import Button from '@semcore/button';
import { LimitsNotice } from '@semcore/limits';
import React from 'react';
import { createRoot } from 'react-dom/client';

export function mount(element, { primaryCta, ...props }) {
  const root = createRoot(element);
  root.render(
    <LimitsNotice
      {...props}
      primaryCta={primaryCta && (
        <Button use='primary' onClick={primaryCta.action}>{primaryCta.text}</Button>
      )}
    />,
  );
  return { unmount: () => root.unmount() };
}
