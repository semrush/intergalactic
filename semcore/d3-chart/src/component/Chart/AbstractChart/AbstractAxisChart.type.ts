import type React from 'react';

import type { BaseChartProps, ListData } from './AbstractChart.type';
import type { NSAxis } from '../../Axis/Axis.type';

type YAxisSide = NSAxis.Props['yAxisPosition'] | 'both';

export type AbstractAxisChartProps<D extends ListData = ListData> = BaseChartProps<D> & {
  /**
   * Group key for all array-based charts (for get keys of items for legend except that group key)
   */
  groupKey?: string;
  /**
   * Show X axis
   * @default true
   */
  showXAxis?: boolean;
  /**
   * Show Y axis
   * @default true
   */
  showYAxis?: boolean;

  /**
   * Position of Y axis.
   * @default 'left'
   */
  yAxisPosition?: YAxisSide;

  /**
   * Count of ticks for X axis
   */
  xTicksCount?: number;
  /**
   * Count of ticks for Y axis
   */
  yTicksCount?: number;

  /**
   * function for format axis item text
   */
  axisXValueFormatter?: (value: unknown) => React.ReactNode;
  axisYValueFormatter?: (value: unknown) => React.ReactNode;

  /**
   * Title of X axis. Rendered only when provided.
   */
  xAxisTitle?: string;
  /**
   * Title of Y axis. Rendered only when provided.
   */
  yAxisTitle?: string;
  /**
   * Position of Y axis title: `left`, `right` or `both`.
   * @default `yAxisPosition` value or 'left' if Y axis is hidden
   */
  yAxisTitlePosition?: YAxisSide;
  /**
   * For vertical titles disables characters rotation while puts
   * characters into the vertical column for better reading in some languages.
   * @default true for `zh` and `ja` locales and false for all others.
   */
  yAxisVerticalWritingMode?: boolean;
};
