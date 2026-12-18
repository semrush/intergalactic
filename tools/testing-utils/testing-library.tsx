import { I18nProvider } from '@semcore/core/lib/utils/enhances/WithI18n';
// eslint-disable-next-line import/order
import type { RenderOptions, RenderResult } from '@testing-library/react';

export * from '@testing-library/user-event';
// eslint-disable-next-line import/export
export * from '@testing-library/react';
// @ts-ignore
import { fireEvent as fireEvent_, render as render_ } from '@testing-library/react';
import React from 'react';
// eslint-disable-next-line import/export
export const fireEvent = fireEvent_;

export interface CustomRenderOptions extends RenderOptions {
  locale?: string;
}

// eslint-disable-next-line import/export
export const render = (
  ui: React.ReactElement,
  options?: CustomRenderOptions,
): RenderResult => {
  const Wrapper = ({ children }: React.PropsWithChildren) => {
    const ExternalWrapper = options?.wrapper;
    const content = ExternalWrapper ? <ExternalWrapper>{children}</ExternalWrapper> : children;

    return (
      <I18nProvider value={options?.locale}>
        {content}
      </I18nProvider>
    );
  };

  return render_(ui, { ...options, wrapper: Wrapper });
};
