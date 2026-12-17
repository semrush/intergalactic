import { Box } from '@semcore/ui/base-components';
import type { CompactHorizontalBarChartProps } from '@semcore/ui/d3-chart';
import { Chart } from '@semcore/ui/d3-chart';
import React from 'react';

import { type FixedContainerProps, getNoAxisChartProps, getPropsToChart } from '../stories_props_helper';

const Demo = (props: CompactHorizontalBarChartProps & FixedContainerProps) => {
  const { plotWidth, plotHeight, withFixedContainer, ...chartProps } = getPropsToChart(props);

  return (
    <Box
      border='1px solid #ddd'
      borderRadius='surface-rounded'
      resize='both'
      w={plotWidth}
      h={plotHeight}
      overflow={withFixedContainer ? undefined : 'auto'}
    >
      <Chart.CompactHorizontalBar
        {...chartProps}
        aria-label='CompactHorizontalBar chart'
      />
    </Box>
  );
};

const data = [
  {
    category: 'Schema.org (Microdata)',
    value: 0,
  },
  {
    category: 'Open graph',
    value: 9650,
  },
  {
    category: 'Twitter cards',
    value: 7650,
  },
  {
    category: 'Microformats',
    value: 14650,
  },
  {
    category: 'Schema.org (JSON-LD)',
    value: 135650,
  },
];

export const defaultProps = getNoAxisChartProps<CompactHorizontalBarChartProps>({
  y: 'category',
  x: 'value',
  plotHeight: 350,
  data,
});

Demo.defaultProps = defaultProps;

export default Demo;
