import logger from './logger';

type ReadFn<In, Out> = (input: In) => Out;
type WriteFn<In> = (input: In) => void;

type Owner = symbol;

export type LayoutTaskErrorInfo = {
  phase: 'read' | 'write';
  key?: string;
};

type CatchFn = (error: unknown, info: LayoutTaskErrorInfo) => void;

type Task = {
  owner: Owner;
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

const describeOwner = (owner: Owner) => owner.description ?? 'unknown';

const describeAnonymous = (tasks: Task[]) => {
  const counts = new Map<string, number>();

  for (const task of tasks) {
    const name = describeOwner(task.owner);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }

  return [...counts].map(([name, count]) => `${name} x${count}`).join(', ') || '0';
};

const reportUncaught = (error: unknown) => {
  setTimeout(() => {
    throw error;
  });
};

class LayoutTask<T = void> {
  private readonly reads: Array<ReadFn<T, unknown>> = [];
  private readonly writes: Array<WriteFn<T>> = [];
  private readonly enqueue: (task: Task) => void;
  private readonly owner: Owner;
  private readonly key?: string;
  private onError?: CatchFn;

  constructor(enqueue: (task: Task) => void, owner: Owner, key?: string) {
    this.enqueue = enqueue;
    this.owner = owner;
    this.key = key;
  }

  read<R>(fn: ReadFn<T, R | typeof SKIP>): LayoutTask<Exclude<R, typeof SKIP>> {
    this.reads.push(fn);
    return this as unknown as LayoutTask<Exclude<R, typeof SKIP>>;
  }

  write(fn: WriteFn<T>): LayoutTask<T> {
    this.writes.push(fn);
    return this;
  }

  catch(fn: CatchFn) {
    this.onError = fn;
    return this;
  }

  schedule() {
    this.enqueue({
      owner: this.owner,
      key: this.key,
      reads: this.reads,
      writes: this.writes,
      onError: this.onError,
    });
  }
}

export class LayoutScheduler {
  private static instance: LayoutScheduler | null = null;

  static getInstance(): LayoutScheduler {
    if (!LayoutScheduler.instance) {
      LayoutScheduler.instance = new LayoutScheduler();
    }

    return LayoutScheduler.instance;
  }

  private constructor() {}

  private keyedTasks = new Map<Owner, Map<string, Task>>();
  private anonymousTasks: Task[] = [];
  private frameId: number | null = null;

  task(owner: Owner, key?: string): LayoutTask {
    return new LayoutTask(this.enqueue, owner, key);
  }

  cancel(owner: Owner) {
    this.keyedTasks.delete(owner);
    this.anonymousTasks = this.anonymousTasks.filter((task) => task.owner !== owner);

    if (this.keyedTasks.size === 0 && this.anonymousTasks.length === 0 && this.frameId !== null) {
      cancelFrame(this.frameId);
      this.frameId = null;
    }
  }

  skip(): typeof SKIP {
    return SKIP;
  }

  private enqueue = (task: Task) => {
    if (task.key === undefined) {
      this.anonymousTasks.push(task);
    } else {
      let ownerTasks = this.keyedTasks.get(task.owner);

      if (!ownerTasks) {
        ownerTasks = new Map();
        this.keyedTasks.set(task.owner, ownerTasks);
      }

      ownerTasks.delete(task.key);
      ownerTasks.set(task.key, task);
    }

    this.requestFlush();
  };

  private flush = () => {
    const keyedTasks = [...this.keyedTasks.values()].flatMap((ownerTasks) => [...ownerTasks.values()]);
    const tasks = [...keyedTasks, ...this.anonymousTasks];

    logger.verbose(
      `\nTimestamp: ${performance.now().toFixed(1)} \nKeyed: ${keyedTasks.map((task) => `${describeOwner(task.owner)}:${task.key}`).join(', ')} \nAnonymous: ${describeAnonymous(this.anonymousTasks)}`,
      'LayoutScheduler',
    );

    this.keyedTasks = new Map();
    this.anonymousTasks = [];
    this.frameId = null;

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

  private requestFlush() {
    if (this.frameId === null) {
      this.frameId = requestFrame(this.flush);
    }
  }
}
