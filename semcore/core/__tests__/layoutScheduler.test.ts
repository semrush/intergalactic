import { afterEach, beforeEach, describe, expect, it, vi } from '@semcore/testing-utils/vitest';
import { Component } from 'react';

import withLayoutScheduler from '../src/decorators/withLayoutScheduler';
import { ScopedLayoutScheduler } from '../src/utils/layoutScheduler';

let frames: Map<number, FrameRequestCallback>;
let lastFrameId: number;

const nextFrame = () => {
  const callbacks = [...frames.values()];
  frames.clear();
  callbacks.forEach((cb) => cb(performance.now()));
};

const pendingFrames = () => frames.size;

beforeEach(() => {
  frames = new Map();
  lastFrameId = 0;

  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    const id = ++lastFrameId;
    frames.set(id, cb);
    return id;
  });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => {
    frames.delete(id);
  });
});

afterEach(() => {
  while (frames.size > 0) nextFrame();

  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('LayoutScheduler', () => {
  describe('batching', () => {
    it('runs all reads before all writes, regardless of chaining order', () => {
      const scheduler = new ScopedLayoutScheduler();
      const log: string[] = [];

      scheduler
        .task('a')
        .read(() => log.push('read a'))
        .write(() => log.push('write a'))
        .schedule();
      scheduler
        .task('b')
        .write(() => log.push('write b'))
        .read(() => log.push('read b'))
        .schedule();

      nextFrame();

      expect(log).toEqual(['read a', 'read b', 'write a', 'write b']);
    });

    it('batches tasks of different components into the same frame', () => {
      const first = new ScopedLayoutScheduler();
      const second = new ScopedLayoutScheduler();
      const log: string[] = [];

      first.task('size').read(() => log.push('read first')).write(() => log.push('write first')).schedule();
      second.task('size').read(() => log.push('read second')).write(() => log.push('write second')).schedule();

      expect(pendingFrames()).toBe(1);

      nextFrame();

      expect(log).toEqual(['read first', 'read second', 'write first', 'write second']);
    });

    it('moves tasks scheduled during a flush to the next frame', () => {
      const scheduler = new ScopedLayoutScheduler();
      const nestedRead = vi.fn();

      scheduler
        .task('outer')
        .read(() => 1)
        .write(() => {
          scheduler.task('nested').read(nestedRead).schedule();
        })
        .schedule();

      nextFrame();

      expect(nestedRead).not.toHaveBeenCalled();
      expect(pendingFrames()).toBe(1);

      nextFrame();

      expect(nestedRead).toHaveBeenCalledTimes(1);
    });
  });

  describe('data flow', () => {
    it('pipes the result of each read into the next one', () => {
      const scheduler = new ScopedLayoutScheduler();
      const second = vi.fn((value: number) => value);

      scheduler
        .task('a')
        .read(() => 21)
        .read(second)
        .schedule();

      nextFrame();

      expect(second).toHaveBeenCalledWith(21);
    });

    it('passes the result of the last read to every write', () => {
      const scheduler = new ScopedLayoutScheduler();
      const firstWrite = vi.fn();
      const secondWrite = vi.fn();

      scheduler
        .task('a')
        .read(() => ({ height: 100 }))
        .read(({ height }) => height + 20)
        .write(firstWrite)
        .write(secondWrite)
        .schedule();

      nextFrame();

      expect(firstWrite).toHaveBeenCalledWith(120);
      expect(secondWrite).toHaveBeenCalledWith(120);
    });
  });

  describe('skip()', () => {
    it('cancels remaining reads and all writes of the task', () => {
      const scheduler = new ScopedLayoutScheduler();
      const secondRead = vi.fn();
      const write = vi.fn();

      scheduler
        .task('a')
        .read(() => scheduler.skip())
        .read(secondRead)
        .write(write)
        .schedule();

      nextFrame();

      expect(secondRead).not.toHaveBeenCalled();
      expect(write).not.toHaveBeenCalled();
    });

    it('does not affect other tasks', () => {
      const scheduler = new ScopedLayoutScheduler();
      const write = vi.fn();

      scheduler.task('skipped').read(() => scheduler.skip()).write(vi.fn()).schedule();
      scheduler.task('other').read(() => 1).write(write).schedule();

      nextFrame();

      expect(write).toHaveBeenCalledWith(1);
    });
  });

  describe('deduplication', () => {
    it('keeps only the latest task with the same key', () => {
      const scheduler = new ScopedLayoutScheduler();
      const first = vi.fn();
      const second = vi.fn();

      scheduler.task('shadow').read(first).schedule();
      scheduler.task('shadow').read(second).schedule();

      nextFrame();

      expect(first).not.toHaveBeenCalled();
      expect(second).toHaveBeenCalledTimes(1);
    });

    it('does not deduplicate anonymous tasks', () => {
      const scheduler = new ScopedLayoutScheduler();
      const read = vi.fn();

      scheduler.task().read(read).schedule();
      scheduler.task().read(read).schedule();
      scheduler.task().read(read).schedule();

      nextFrame();

      expect(read).toHaveBeenCalledTimes(3);
    });

    it('does not deduplicate the same key across different scopes', () => {
      const first = new ScopedLayoutScheduler();
      const second = new ScopedLayoutScheduler();
      const firstRead = vi.fn();
      const secondRead = vi.fn();

      first.task('shadow').read(firstRead).schedule();
      second.task('shadow').read(secondRead).schedule();

      nextFrame();

      expect(firstRead).toHaveBeenCalledTimes(1);
      expect(secondRead).toHaveBeenCalledTimes(1);
    });

    it('allows the same key again in the next frame', () => {
      const scheduler = new ScopedLayoutScheduler();
      const read = vi.fn();

      scheduler.task('shadow').read(read).schedule();
      nextFrame();
      scheduler.task('shadow').read(read).schedule();
      nextFrame();

      expect(read).toHaveBeenCalledTimes(2);
    });
  });

  describe('cancel()', () => {
    it('drops pending keyed and anonymous tasks of the scope', () => {
      const scheduler = new ScopedLayoutScheduler();
      const keyed = vi.fn();
      const anonymous = vi.fn();

      scheduler.task('a').read(keyed).schedule();
      scheduler.task().read(anonymous).schedule();
      scheduler.cancel();

      nextFrame();

      expect(keyed).not.toHaveBeenCalled();
      expect(anonymous).not.toHaveBeenCalled();
    });

    it('does not drop tasks of other scopes', () => {
      const cancelled = new ScopedLayoutScheduler();
      const alive = new ScopedLayoutScheduler();
      const cancelledRead = vi.fn();
      const aliveRead = vi.fn();

      cancelled.task('size').read(cancelledRead).schedule();
      alive.task('size').read(aliveRead).schedule();
      cancelled.cancel();

      expect(pendingFrames()).toBe(1);

      nextFrame();

      expect(cancelledRead).not.toHaveBeenCalled();
      expect(aliveRead).toHaveBeenCalledTimes(1);
    });

    it('cancels the frame when the queue becomes empty', () => {
      const scheduler = new ScopedLayoutScheduler();

      scheduler.task('a').read(() => 1).schedule();
      scheduler.cancel();

      expect(pendingFrames()).toBe(0);
    });
  });

  describe('errors', () => {
    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    });

    it('passes a read error to .catch() with phase and key, and skips writes', () => {
      const scheduler = new ScopedLayoutScheduler();
      const error = new Error('read failed');
      const onError = vi.fn();
      const write = vi.fn();

      scheduler
        .task('a')
        .read(() => {
          throw error;
        })
        .write(write)
        .catch(onError)
        .schedule();

      nextFrame();

      expect(write).not.toHaveBeenCalled();
      expect(onError).toHaveBeenCalledWith(error, { phase: 'read', key: 'a' });
    });

    it('passes a write error to .catch() and still runs the other writes of the task', () => {
      const scheduler = new ScopedLayoutScheduler();
      const error = new Error('write failed');
      const onError = vi.fn();
      const secondWrite = vi.fn();

      scheduler
        .task('a')
        .read(() => 1)
        .write(() => {
          throw error;
        })
        .write(secondWrite)
        .catch(onError)
        .schedule();

      nextFrame();

      expect(secondWrite).toHaveBeenCalledWith(1);
      expect(onError).toHaveBeenCalledWith(error, { phase: 'write', key: 'a' });
    });

    it('does not break other tasks in the same frame', () => {
      const scheduler = new ScopedLayoutScheduler();
      const write = vi.fn();

      scheduler
        .task('broken')
        .read(() => {
          throw new Error('boom');
        })
        .catch(vi.fn())
        .schedule();
      scheduler.task('healthy').read(() => 1).write(write).schedule();

      nextFrame();

      expect(write).toHaveBeenCalledWith(1);
    });

    it('reports an error as uncaught when there is no .catch()', () => {
      const scheduler = new ScopedLayoutScheduler();
      const error = new Error('unhandled');

      scheduler
        .task('a')
        .read(() => {
          throw error;
        })
        .schedule();

      nextFrame();

      expect(() => vi.runAllTimers()).toThrow(error);
    });

    it('reports an error thrown inside .catch() as uncaught', () => {
      const scheduler = new ScopedLayoutScheduler();
      const handlerError = new Error('handler failed');

      scheduler
        .task('a')
        .read(() => {
          throw new Error('original');
        })
        .catch(() => {
          throw handlerError;
        })
        .schedule();

      nextFrame();

      expect(() => vi.runAllTimers()).toThrow(handlerError);
    });

    it('does not report errors handled by .catch()', () => {
      const scheduler = new ScopedLayoutScheduler();

      scheduler
        .task('a')
        .read(() => {
          throw new Error('handled');
        })
        .catch(vi.fn())
        .schedule();

      nextFrame();

      expect(() => vi.runAllTimers()).not.toThrow();
    });
  });
});

describe('@withLayoutScheduler', () => {
  it('gives every instance its own scope', () => {
    @withLayoutScheduler
    class Foo extends Component {
      layoutScheduler!: ScopedLayoutScheduler;
    }

    const first = new Foo({});
    const second = new Foo({});

    expect(first.layoutScheduler).toBeInstanceOf(ScopedLayoutScheduler);
    expect(first.layoutScheduler).not.toBe(second.layoutScheduler);
  });

  it('cancels pending tasks on unmount', () => {
    const read = vi.fn();

    @withLayoutScheduler
    class Foo extends Component {
      layoutScheduler!: ScopedLayoutScheduler;

      componentWillUnmount() {}

      doSomeLayoutWork() {
        this.layoutScheduler.task('a').read(read).schedule();
      }
    }

    const instance = new Foo({});

    instance.doSomeLayoutWork();
    instance.componentWillUnmount();

    nextFrame();

    expect(read).not.toHaveBeenCalled();
  });
});
