import logger from './logger';

type ReadFn<In, Out> = (input: In) => Out;
type WriteFn<In> = (input: In) => void;

type OwnerId = number;

export type LayoutTaskErrorInfo = {
  phase: 'read' | 'write';
  key?: string;
};

type CatchFn = (error: unknown, info: LayoutTaskErrorInfo) => void;

type Task = {
  owner: OwnerId;
  key?: string;
  reads: Array<ReadFn<any, any>>;
  writes: Array<WriteFn<any>>;
  onError?: CatchFn;
};

type TaskError = {
  task: Task;
  error: unknown;
  phase: LayoutTaskErrorInfo['phase'];
};

const SKIP: unique symbol = Symbol('LayoutScheduler.skip');

const requestFrame = (cb: () => void): number =>
  typeof requestAnimationFrame === 'function'
    ? requestAnimationFrame(cb)
    : (setTimeout(cb, 16) as unknown as number);

const cancelFrame = (id: number) =>
  typeof cancelAnimationFrame === 'function' ? cancelAnimationFrame(id) : clearTimeout(id);

const reportUncaught = (error: unknown) => {
  setTimeout(() => {
    throw error;
  });
};

class LayoutTask<T = void> {
  private readonly reads: Array<ReadFn<T, unknown>> = [];
  private readonly writes: Array<WriteFn<T>> = [];
  private readonly scheduler: LayoutScheduler;
  private readonly owner: OwnerId;
  private readonly key?: string;
  private onError?: CatchFn;

  constructor(scheduler: LayoutScheduler, owner: OwnerId, key?: string) {
    this.scheduler = scheduler;
    this.owner = owner;
    this.key = key;
  }

  read<R>(fn: ReadFn<T, R | typeof SKIP>): LayoutTask<Exclude<R, typeof SKIP>> {
    this.reads.push(fn);
    return this as unknown as LayoutTask<Exclude<R, typeof SKIP>>;
  }

  write(fn: WriteFn<T>) {
    this.writes.push(fn);
    return this;
  }

  catch(fn: CatchFn) {
    this.onError = fn;
    return this;
  }

  schedule() {
    this.scheduler.enqueue({
      owner: this.owner,
      key: this.key,
      reads: this.reads,
      writes: this.writes,
      onError: this.onError,
    });
  }
}

class LayoutScheduler {
  private keyedTasks = new Map<string, Task>();
  private anonymousTasks: Task[] = [];
  private frameId: number | null = null;
  private lastOwnerId: OwnerId = 0;

  createOwner(): OwnerId {
    return ++this.lastOwnerId;
  }

  enqueue(task: Task) {
    if (task.key === undefined) {
      this.anonymousTasks.push(task);
    } else {
      const ownerKey = `${task.owner}:${task.key}`;

      this.keyedTasks.delete(ownerKey);
      this.keyedTasks.set(ownerKey, task);
    }

    this.requestFlush();
  }

  flush = () => {
    if (this.frameId !== null) {
      cancelFrame(this.frameId);
      this.frameId = null;
    }

    const tasks = [...this.keyedTasks.values(), ...this.anonymousTasks];

    logger.verbose(
      `\nTimestamp: ${performance.now().toFixed(1)} \nKeyed: ${[...this.keyedTasks.keys()].join(', ')} \nAnonymous: ${this.anonymousTasks.length}`,
      'LayoutScheduler',
    );

    this.keyedTasks = new Map();
    this.anonymousTasks = [];

    const results: unknown[] = [];
    const errors: TaskError[] = [];

    for (const task of tasks) {
      let value: unknown = undefined;
      try {
        for (const read of task.reads) {
          value = read(value);
          if (value === SKIP) break;
        }
      } catch (error) {
        value = SKIP;
        errors.push({ task, error, phase: 'read' });
      }
      results.push(value);
    }

    tasks.forEach((task, index) => {
      const value = results[index];

      if (value === SKIP) return;

      for (const write of task.writes) {
        try {
          write(value);
        } catch (error) {
          errors.push({ task, error, phase: 'write' });
        }
      }
    });

    errors.forEach(this.handleError);
  };

  private handleError = ({ task, error, phase }: TaskError) => {
    const info: LayoutTaskErrorInfo = { phase, key: task.key };

    logger.warn(
      true,
      `${phase} failed in task "${task.key ?? 'anonymous'}"${task.onError ? ', passed to .catch()' : ''}: ${String(error)}`,
      'LayoutScheduler',
    );

    if (!task.onError) {
      reportUncaught(error);
      return;
    }

    try {
      task.onError(error, info);
    } catch (handlerError) {
      reportUncaught(handlerError);
    }
  };

  cancel(owner: OwnerId) {
    for (const [key, task] of this.keyedTasks) {
      if (task.owner === owner) this.keyedTasks.delete(key);
    }
    this.anonymousTasks = this.anonymousTasks.filter((task) => task.owner !== owner);

    if (this.keyedTasks.size === 0 && this.anonymousTasks.length === 0 && this.frameId !== null) {
      cancelFrame(this.frameId);
      this.frameId = null;
    }
  }

  reset() {
    if (this.frameId !== null) {
      cancelFrame(this.frameId);
      this.frameId = null;
    }
    this.keyedTasks.clear();
    this.anonymousTasks = [];
  }

  private requestFlush() {
    if (this.frameId === null) {
      this.frameId = requestFrame(this.flush);
    }
  }
}

const globalLayoutScheduler: LayoutScheduler = new LayoutScheduler();

export class ScopedLayoutScheduler {
  private readonly scheduler: LayoutScheduler = globalLayoutScheduler;
  private readonly owner: OwnerId;

  constructor() {
    this.owner = globalLayoutScheduler.createOwner();
  }

  task(key?: string): LayoutTask {
    return new LayoutTask(this.scheduler, this.owner, key);
  }

  cancel() {
    this.scheduler.cancel(this.owner);
  }

  skip(): typeof SKIP {
    return SKIP;
  }
}
