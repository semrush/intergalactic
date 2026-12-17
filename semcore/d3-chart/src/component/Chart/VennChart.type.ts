import type { Flex } from '@semcore/base-components';
import type { Intergalactic } from '@semcore/core';
import type { ScaleLinear } from 'd3-scale';

import type { BaseChartProps } from './AbstractChart/AbstractChart.type';

export type DataKey = string;

export type VennChartData = Record<DataKey, number>;

export type VennChartProps = Intergalactic.InternalTypings.EfficientOmit<
  BaseChartProps<VennChartData>,
  'showTotalInTooltip' | 'showDeltaPercentInTooltip' | 'getPercentDelta' | 'deltaPercentGrowthColor'
> & {
  /** Internal */
  groupKey?: never;
  /** Custom x-axis scale */
  xScale?: ScaleLinear<any, any>;
  /** Custom y-axis scale */
  yScale?: ScaleLinear<any, any>;
  /** Callback triggered when a user clicks on a circle */
  onClickVennItem?: (key: DataKey, e: React.SyntheticEvent) => void;
  /**
   * Rotate sets in the chart
   * @default Math.PI / 2
   */
  orientation?: number;
  /**
   * The function for sorting sets inside the chart
   * @default (circle1, circle2) => circle2.radius - circle1.radius
   */
  orientationOrder?: (c1: { radius: number }, c2: { radius: number }) => number;
  /**
   * Fallback for minimum value radius
   * @default 6
   * */
  minRadius?: number;
};

export type VennChartDefaultProps = {
  direction: 'row-reverse';
  alignItems: 'flex-start';
  marginY: 0;
  marginX: 0;
  locale: 'en';
  orientation: number;
  orientationOrder: (c1: { radius: number }, c2: { radius: number }) => number;
  minRadius: number;
};

export type VennChartType = Intergalactic.Component<typeof Flex, VennChartProps>;
