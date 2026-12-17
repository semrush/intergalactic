import { Box } from '@semcore/ui/base-components';
import type { BarChartProps } from '@semcore/ui/d3-chart';
import { Chart } from '@semcore/ui/d3-chart';
import React from 'react';

import StackedBarMockData from '../../../__mocks__/stacked-bar';
import { type FixedContainerProps, getChartProps, getPropsToChart } from '../stories_props_helper';

const Demo = (props: BarChartProps & FixedContainerProps) => {
  const { plotWidth, plotHeight, withFixedContainer, ...chartProps } = getPropsToChart(props);

  return (
    <Box
      border='1px solid #ddd'
      borderRadius='surface-rounded'
      resize='both'
      w={plotWidth}
      h={plotHeight}
      overflow={withFixedContainer ? undefined : 'auto'}
      pr={5}
    >
      <Chart.Bar
        {...chartProps}
        aria-label='Stacked bar chart'
      />
    </Box>
  );
};

const data = StackedBarMockData.ThreeBars;

export const defaultProps = getChartProps<BarChartProps>({
  groupKey: 'bar',
  data,
  type: 'stack',
  maxBarSize: 12,
});

Demo.defaultProps = defaultProps;

export default Demo;
