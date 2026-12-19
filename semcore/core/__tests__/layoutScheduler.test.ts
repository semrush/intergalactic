import { afterEach, beforeEach, describe, expect, it, vi } from '@semcore/testing-utils/vitest';

import { LayoutScheduler } from '../src/utils/layoutScheduler';

const layoutScheduler = LayoutScheduler.getInstance();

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
      const owner = Symbol('button');
      const log: string[] = [];

      layoutScheduler
        .task(owner, 'a')
        .read(() => log.push('read a'))
        .write(() => log.push('write a'))
        .schedule();
      layoutScheduler
        .task(owner, 'b')
        .write(() => log.push('write b'))
        .read(() => log.push('read b'))
        .schedule();

      nextFrame();

      expect(log).toEqual(['read a', 'read b', 'write a', 'write b']);
    });

    it('batches tasks of different components into the same frame', () => {
      const firstOwner = Symbol('button');
      const secondOwner = Symbol('link');
      const log: string[] = [];

      layoutScheduler.task(firstOwner, 'size').read(() => log.push('read first')).write(() => log.push('write first')).schedule();
      layoutScheduler.task(secondOwner, 'size').read(() => log.push('read second')).write(() => log.push('write second')).schedule();

      expect(pendingFrames()).toBe(1);

      nextFrame();

      expect(log).toEqual(['read first', 'read second', 'write first', 'write second']);
    });

    it('moves tasks scheduled during a flush to the next frame', () => {
      const owner = Symbol('button');
      const nestedRead = vi.fn();

      layoutScheduler
        .task(owner, 'outer')
        .read(() => 1)
        .write(() => {
          layoutScheduler.task(owner, 'nested').read(nestedRead).schedule();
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
      const owner = Symbol('button');
      const second = vi.fn((value: number) => value);

      layoutScheduler
        .task(owner, 'a')
        .read(() => 21)
        .read(second)
        .schedule();

      nextFrame();

      expect(second).toHaveBeenCalledWith(21);
    });

    it('passes the result of the last read to every write', () => {
      const owner = Symbol('button');
      const firstWrite = vi.fn();
      const secondWrite = vi.fn();

      layoutScheduler
        .task(owner, 'a')
        .read(() => ({ height: 100 }))
        .read(({ height }) => height + 20)
        .write(firstWrite)
        .write(secondWrite)
        .schedule();

      nextFrame();

      expect(firstWrite).toHaveBeenCalledWith(120);
      expect(secondWrite).toHaveBeenCalledWith(120);
    });

    it('passes the read result to it\'s own write pipeline', () => {
      const firstOwner = Symbol('button');
      const secondOwner = Symbol('link');

      const firstWriteHandler = vi.fn();
      const secondWriteHandler = vi.fn();

      layoutScheduler.task(firstOwner, 'size').read(() => 1).write(firstWriteHandler).schedule();
      layoutScheduler.task(secondOwner, 'size').read(() => 2).write(secondWriteHandler).schedule();

      nextFrame();

      expect(firstWriteHandler).toHaveBeenCalledWith(1);
      expect(secondWriteHandler).toHaveBeenCalledWith(2);
    });
  });

  describe('skip()', () => {
    it('cancels remaining reads and all writes of the task', () => {
      const owner = Symbol('button');
      const secondRead = vi.fn();
      const write = vi.fn();

      layoutScheduler
        .task(owner, 'a')
        .read(() => layoutScheduler.skip())
        .read(secondRead)
        .write(write)
        .schedule();

      nextFrame();

      expect(secondRead).not.toHaveBeenCalled();
      expect(write).not.toHaveBeenCalled();
    });

    it('does not affect other tasks', () => {
      const owner = Symbol('button');
      const write = vi.fn();

      layoutScheduler.task(owner, 'skipped').read(() => layoutScheduler.skip()).write(vi.fn()).schedule();
      layoutScheduler.task(owner, 'other').read(() => 1).write(write).schedule();

      nextFrame();

      expect(write).toHaveBeenCalledWith(1);
    });
  });

  describe('deduplication', () => {
    it('keeps only the latest task with the same key', () => {
      const owner = Symbol('button');
      const first = vi.fn();
      const second = vi.fn();

      layoutScheduler.task(owner, 'shadow').read(first).schedule();
      layoutScheduler.task(owner, 'shadow').read(second).schedule();

      nextFrame();

      expect(first).not.toHaveBeenCalled();
      expect(second).toHaveBeenCalledTimes(1);
    });

    it('does not deduplicate anonymous tasks', () => {
      const owner = Symbol('button');
      const read = vi.fn();

      layoutScheduler.task(owner).read(read).schedule();
      layoutScheduler.task(owner).read(read).schedule();
      layoutScheduler.task(owner).read(read).schedule();

      nextFrame();

      expect(read).toHaveBeenCalledTimes(3);
    });

    it('does not deduplicate the same key across different owners', () => {
      const firstOwner = Symbol('button');
      const secondOwner = Symbol('link');
      const firstRead = vi.fn();
      const secondRead = vi.fn();

      layoutScheduler.task(firstOwner, 'shadow').read(firstRead).schedule();
      layoutScheduler.task(secondOwner, 'shadow').read(secondRead).schedule();

      nextFrame();

      expect(firstRead).toHaveBeenCalledTimes(1);
      expect(secondRead).toHaveBeenCalledTimes(1);
    });

    it('allows the same key again in the next frame', () => {
      const owner = Symbol('button');
      const read = vi.fn();

      layoutScheduler.task(owner, 'shadow').read(read).schedule();
      nextFrame();
      layoutScheduler.task(owner, 'shadow').read(read).schedule();
      nextFrame();

      expect(read).toHaveBeenCalledTimes(2);
    });
  });

  describe('cancel()', () => {
    it('drops pending keyed and anonymous tasks of the owner', () => {
      const owner = Symbol('button');
      const keyed = vi.fn();
      const anonymous = vi.fn();

      layoutScheduler.task(owner, 'a').read(keyed).schedule();
      layoutScheduler.task(owner).read(anonymous).schedule();
      layoutScheduler.cancel(owner);

      nextFrame();

      expect(keyed).not.toHaveBeenCalled();
      expect(anonymous).not.toHaveBeenCalled();
    });

    it('does not drop tasks of other owners', () => {
      const cancelled = Symbol('button');
      const alive = Symbol('link');
      const cancelledRead = vi.fn();
      const aliveRead = vi.fn();

      layoutScheduler.task(cancelled, 'size').read(cancelledRead).schedule();
      layoutScheduler.task(alive, 'size').read(aliveRead).schedule();
      layoutScheduler.cancel(cancelled);

      expect(pendingFrames()).toBe(1);

      nextFrame();

      expect(cancelledRead).not.toHaveBeenCalled();
      expect(aliveRead).toHaveBeenCalledTimes(1);
    });

    it('cancels the frame when the queue becomes empty', () => {
      const owner = Symbol('button');

      layoutScheduler.task(owner, 'a').read(() => 1).schedule();
      layoutScheduler.cancel(owner);

      expect(pendingFrames()).toBe(0);
    });
  });

  describe('errors', () => {
    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    });

    it('passes a read error to .catch() with phase and key, and skips writes', () => {
      const owner = Symbol('button');
      const error = new Error('read failed');
      const onError = vi.fn();
      const write = vi.fn();

      layoutScheduler
        .task(owner, 'a')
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
      const owner = Symbol('button');
      const error = new Error('write failed');
      const onError = vi.fn();
      const secondWrite = vi.fn();

      layoutScheduler
        .task(owner, 'a')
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
      const owner = Symbol('button');
      const write = vi.fn();

      layoutScheduler
        .task(owner, 'broken')
        .read(() => {
          throw new Error('boom');
        })
        .catch(vi.fn())
        .schedule();
      layoutScheduler.task(owner, 'healthy').read(() => 1).write(write).schedule();

      nextFrame();

      expect(write).toHaveBeenCalledWith(1);
    });

    it('reports an error as uncaught when there is no .catch()', () => {
      const owner = Symbol('button');
      const error = new Error('unhandled');

      layoutScheduler
        .task(owner, 'a')
        .read(() => {
          throw error;
        })
        .schedule();

      nextFrame();

      expect(() => vi.runAllTimers()).toThrow(error);
    });

    it('reports an error thrown inside .catch() as uncaught', () => {
      const owner = Symbol('button');
      const handlerError = new Error('handler failed');

      layoutScheduler
        .task(owner, 'a')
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
      const owner = Symbol('button');

      layoutScheduler
        .task(owner, 'a')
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
