import { fireEvent } from '@semcore/testing-utils/testing-library';
import { afterEach, expect, test, describe, vi } from '@semcore/testing-utils/vitest';
import React from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';

import { Animation } from '../src';

let root = null;
let container = null;

const renderSync = (element) => {
  container = document.createElement('div');
  root = createRoot(container);

  document.body.appendChild(container);

  flushSync(() => {
    root.render(element);
  });

  return container;
};

const rerenderSync = (element) => {
  flushSync(() => {
    root.render(element);
  });
};

describe('Animation', () => {
  afterEach(() => {
    if (root && container) {
      flushSync(() => {
        root.unmount();
      });
      container.remove();
      root = null;
      container = null;
    }

    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  test('Verify not renders when visible is false and preserveNode is false', () => {
    const container = renderSync(
      <Animation visible={false} preserveNode={false}>
        Content
      </Animation>,
    );
    expect(container.textContent).not.toContain('Content');
  });

  test('Verify preserve node when preserveNode is true', () => {
    const container = renderSync(
      <Animation visible={false} preserveNode={true}>
        Content
      </Animation>,
    );
    expect(container.textContent).toContain('Content');
  });

  test('Verify animationsDisabled fallback uses zero timeout', () => {
    vi.useFakeTimers();
    const setTimeoutSpy = vi.spyOn(globalThis, 'setTimeout');
    setTimeoutSpy.mockClear();

    renderSync(
      <Animation visible={false} preserveNode animationsDisabled>
        Content
      </Animation>,
    );

    expect(setTimeoutSpy).toHaveBeenCalled();
    const calls = setTimeoutSpy.mock.calls;
    expect(calls[calls.length - 1][1]).toBe(0);
  });

  test('Verify fallback timeout uses exit duration and delay', () => {
    vi.useFakeTimers();
    const setTimeoutSpy = vi.spyOn(globalThis, 'setTimeout');
    setTimeoutSpy.mockClear();

    renderSync(
      <Animation visible={false} preserveNode duration={[300, 200]} delay={[0, 50]}>
        Content
      </Animation>,
    );

    expect(setTimeoutSpy).toHaveBeenCalled();
    const calls = setTimeoutSpy.mock.calls;
    expect(calls[calls.length - 1][1]).toBe(350);
  });

  describe('exit without animation events', () => {
    const renderAnimation = (visible) => (
      <Animation visible={visible} duration={300}>
        <div data-testid='child'>Content</div>
      </Animation>
    );

    test('Verify fallback timer unmounts the node when animationend does not fire after animationstart', () => {
      vi.useFakeTimers();
      const container = renderSync(renderAnimation(true));

      flushSync(() => {
        fireEvent.animationStart(container.firstChild);
      });
      rerenderSync(renderAnimation(false));

      flushSync(() => {
        vi.advanceTimersByTime(399);
      });
      expect(container.textContent).toContain('Content');

      flushSync(() => {
        vi.advanceTimersByTime(1);
      });
      expect(container.textContent).not.toContain('Content');
    });

    test('Verify animationend bubbled from a child does not unmount the node', () => {
      vi.useFakeTimers();
      const container = renderSync(renderAnimation(true));

      rerenderSync(renderAnimation(false));
      flushSync(() => {
        fireEvent.animationEnd(container.querySelector('[data-testid="child"]'));
      });
      expect(container.textContent).toContain('Content');

      flushSync(() => {
        vi.advanceTimersByTime(400);
      });
      expect(container.textContent).not.toContain('Content');
    });

    test('Verify animationend on the root unmounts the node before the fallback timer', () => {
      vi.useFakeTimers();
      const container = renderSync(renderAnimation(true));

      rerenderSync(renderAnimation(false));
      flushSync(() => {
        fireEvent.animationEnd(container.firstChild);
      });
      expect(container.textContent).not.toContain('Content');
    });
  });

  describe('fallback timer', () => {
    const renderAnimation = (visible) => (
      <Animation visible={visible} duration={300}>
        Content
      </Animation>
    );

    test('Verify no fallback timer stays pending after unmount', () => {
      vi.useFakeTimers();
      renderSync(renderAnimation(true));
      rerenderSync(renderAnimation(false));
      expect(vi.getTimerCount()).toBe(1);

      flushSync(() => {
        root.unmount();
      });
      container.remove();
      root = null;
      container = null;

      expect(vi.getTimerCount()).toBe(0);
    });

    test('Verify timer of an earlier hide does not unmount the node after it is shown and hidden again', () => {
      vi.useFakeTimers();
      const container = renderSync(renderAnimation(true));

      rerenderSync(renderAnimation(false));
      flushSync(() => {
        vi.advanceTimersByTime(300);
      });
      rerenderSync(renderAnimation(true));
      flushSync(() => {
        vi.advanceTimersByTime(50);
      });
      rerenderSync(renderAnimation(false));
      expect(vi.getTimerCount()).toBe(1);

      flushSync(() => {
        vi.advanceTimersByTime(399);
      });
      expect(container.textContent).toContain('Content');

      flushSync(() => {
        vi.advanceTimersByTime(1);
      });
      expect(container.textContent).not.toContain('Content');
    });
  });

  describe('zero exit duration', () => {
    const cases = [
      { name: 'duration=0', props: { duration: 0 }, unmountAfter: 100 },
      { name: 'animationsDisabled', props: { duration: 300, animationsDisabled: true }, unmountAfter: 0 },
    ];

    for (const { name, props, unmountAfter } of cases) {
      test(`Verify ${name} unmounts the node after ${unmountAfter}ms without animation events`, () => {
        vi.useFakeTimers();
        const container = renderSync(
          <Animation visible {...props}>
            Content
          </Animation>,
        );

        rerenderSync(
          <Animation visible={false} {...props}>
            Content
          </Animation>,
        );

        if (unmountAfter > 0) {
          flushSync(() => {
            vi.advanceTimersByTime(unmountAfter - 1);
          });
          expect(container.textContent).toContain('Content');
        }

        flushSync(() => {
          vi.advanceTimersByTime(unmountAfter > 0 ? 1 : 0);
        });
        expect(container.textContent).not.toContain('Content');
      });
    }
  });

  describe('rapid visible toggles', () => {
    const renderAnimation = (visible) => (
      <Animation visible={visible} duration={300}>
        Content
      </Animation>
    );

    const toggle = (sequence) => {
      for (const visible of sequence.slice(1)) {
        flushSync(() => {
          vi.advanceTimersByTime(50);
        });
        rerenderSync(renderAnimation(visible));
      }
    };

    test('Verify node stays rendered after true, false, true', () => {
      vi.useFakeTimers();
      const container = renderSync(renderAnimation(true));

      toggle([true, false, true]);
      flushSync(() => {
        vi.runAllTimers();
      });

      expect(container.textContent).toContain('Content');
    });

    test('Verify node unmounts after false, true, false', () => {
      vi.useFakeTimers();
      const container = renderSync(renderAnimation(false));
      expect(container.textContent).not.toContain('Content');

      toggle([false, true]);
      expect(container.textContent).toContain('Content');

      toggle([true, false]);
      flushSync(() => {
        vi.advanceTimersByTime(399);
      });
      expect(container.textContent).toContain('Content');

      flushSync(() => {
        vi.advanceTimersByTime(1);
      });
      expect(container.textContent).not.toContain('Content');
    });
  });
});
