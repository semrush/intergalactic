import { I18nProvider } from '@semcore/core/lib/utils/enhances/WithI18n';
import type { Lang } from '@semcore/limits-mf-provider';
import { LimitsProvider as LimitsTexts } from '@semcore/limits-mf-provider';
import { fireEvent, render as baseRender } from '@semcore/testing-utils/testing-library';
import type { RenderResult } from '@semcore/testing-utils/testing-library';
import { expect, vi } from '@semcore/testing-utils/vitest';
import React from 'react';

import { LimitsProvider } from '../src';

/** Renders inside the language and limits texts providers: without the latter the trust line and the seamless purchase texts are skeletons. */
export const render = (ui: React.ReactElement, { locale = 'en' }: { locale?: Lang } = {}) =>
  baseRender(ui, {
    wrapper: ({ children }: React.PropsWithChildren) => (
      <I18nProvider value={locale}>
        <LimitsProvider value={LimitsTexts}>{children}</LimitsProvider>
      </I18nProvider>
    ),
  });

/** formatjs reports a missing translation through console.error, which overflows the jsdom console; translations have their own test. */
export const ignoreMissingTranslations = () => {
  const consoleError = console.error;
  vi.spyOn(console, 'error').mockImplementation((...args) => {
    if (String(args[0]).includes('MISSING_TRANSLATION')) return;
    consoleError(...args);
  });
};

export const getMeter = (container: HTMLElement) => {
  const meter = container.querySelector<HTMLElement>('[role="meter"]');
  expect(meter).not.toBeNull();

  return meter!;
};

export const getRoot = (container: HTMLElement) => getMeter(container).parentElement!;
export const getFill = (container: HTMLElement) => getMeter(container).firstElementChild as HTMLElement;
export const getCounter = (container: HTMLElement) => getRoot(container).firstElementChild!.lastElementChild!;

export const getFilledValue = (container: HTMLElement) => {
  const match = getFill(container).getAttribute('style')?.match(/--filled-value[\w-]*:\s*([^;]+)/);
  expect(match).not.toBeNull();

  return Number(match![1]);
};

export const noticeProps = {
  title: 'Title',
  description: 'Description',
  primaryCta: { text: 'Start free 7-day trial', action: () => {} },
};

export const getRegion = (container: HTMLElement) => container.firstElementChild as HTMLElement;

type ActionCta = { text: string; action: () => void; disabled?: boolean };

/**
 * Renders the component twice, with only the primary and then only the secondary CTA disabled:
 * the disabled one is a disabled button that does not call its action, the other one stays enabled.
 */
export const expectOnlyDisabledCtaIsBlocked = (
  renderCtas: (primaryCta: ActionCta, secondaryCta: ActionCta) => RenderResult,
) => {
  for (const disabled of ['Primary', 'Secondary']) {
    const actions = { Primary: vi.fn(), Secondary: vi.fn() };
    const { getByRole, unmount } = renderCtas(
      { text: 'Primary', action: actions.Primary, disabled: disabled === 'Primary' },
      { text: 'Secondary', action: actions.Secondary, disabled: disabled === 'Secondary' },
    );
    const enabled = disabled === 'Primary' ? 'Secondary' : 'Primary';

    expect(getByRole('button', { name: disabled }), disabled).toHaveProperty('disabled', true);
    expect(getByRole('button', { name: enabled }), enabled).toHaveProperty('disabled', false);

    fireEvent.click(getByRole('button', { name: disabled }));
    fireEvent.click(getByRole('button', { name: enabled }));

    expect(actions[disabled as 'Primary'], disabled).not.toHaveBeenCalled();
    expect(actions[enabled as 'Primary'], enabled).toHaveBeenCalledTimes(1);
    unmount();
  }
};
