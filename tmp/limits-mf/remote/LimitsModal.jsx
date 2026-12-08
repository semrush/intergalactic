import LineChart from '@semcore/illustration/LineChart';
import { LimitsModal } from '@semcore/limits';
import React from 'react';
import { createRoot } from 'react-dom/client';

export function mount(element, { image, ...props }) {
  const root = createRoot(element);
  root.render(
    <LimitsModal
      {...props}
      visible
      advancedImage={image && <LineChart width={image.width} height={image.height} aria-hidden='true' />}
    />,
  );
  return { unmount: () => root.unmount() };
}
