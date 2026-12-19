import { Box } from '@semcore/ui/base-components';
import type { LineChartProps } from '@semcore/ui/d3-chart';
import { Chart, minMax } from '@semcore/ui/d3-chart';
import { scaleLinear } from 'd3-scale';
import React from 'react';

import dataPipeline, {
  base as baseData,
  type DataTypeMode,
  type HighlightDotsMode,
} from './__mocks__';
import { type FixedContainerProps, getChartProps, getPropsToChart } from '../stories_props_helper';

export type { DataTypeMode, HighlightDotsMode };

type LineChartStoryProps = LineChartProps & {
  useExplicitPlotWidth?: boolean;
  highlightDots?: HighlightDotsMode;
  dataType?: DataTypeMode;
  /**
   * Which `tooltipTitleFormatter` to pass, or `off` to keep the built-in title.
   *
   * The variants label the bare index, because that is what this story's group key is.
   * Date-shaped titles are not demonstrated here on purpose — `tooltip-default-format.tsx`
   * is the story for those, and it is Date-keyed to begin with.
   */
  titleFormat?: 'off' | keyof typeof titleFormats;
  /**
   * Which `getPercentDelta` override to pass, or `off` to keep the built-in calculation.
   *
   * Needs `showDeltaPercentInTooltip` to be on to show up at all. See `deltaOverrides`
   * for what each variant demonstrates.
   */
  deltaOverride?: 'off' | keyof typeof deltaOverrides;
  withInterpolatedGaps?: boolean;
  /**
   * Widens the X domain by this many units on each side, so the first and last points no longer
   * sit on the axis edges. Applied once the plot width is known.
   */
  xDomainPadding?: number;

  withReferenceLine?: boolean;
  withReferenceArea?: boolean;

  referenceLineValue?: number;
  referenceLineArea?: number;
  /**
   * Number of reference lines, passed as an array and spaced 5 points apart from
   * `referenceLineValue`. Unset keeps the single-object form.
   */
  referenceLineCount?: number;
  /** Puts every line from `referenceLineCount` on the same value instead of 5 points apart. */
  referenceLinesOverlap?: boolean;
  referenceAreaStart?: number;
  referenceAreaEnd?: number;
  referenceAreaUse?: 'neutral' | 'insight' | 'good' | 'bad';
  referenceAreaTitle?: string;
  referenceAreaSubTitle?: string;
};

/**
 * Variants for `tooltipTitleFormatter`, which formats the tooltip title only and leaves the
 * series values to `tooltipValueFormatter`.
 *
 */
const titleFormats = {
  point: (value: unknown) => `Point ${value}`,
  week: (value: unknown) => `Week ${value}`,
  padded: (value: unknown) => `#${String(value).padStart(2, '0')}`,
} as const;

/**
 * Variants for `getPercentDelta`, which replaces the built-in delta calculation.
 *
 * Every variant honours the declared `number | null` contract — what they show is what the
 * chart does with returns that are valid yet unusable, and where an override stops matching
 * the built-in behaviour.
 *
 * variant            | what it demonstrates
 * -------------------|------------------------------------------------------------
 * custom             | a correct override, for reference
 * divideByZero       | the built-in formula without its zero guard — `NaN`/`Infinity`
 *                    | are valid `number`s, so they reach the tooltip verbatim
 * includesFirstPoint | an override also runs for index 0, unlike the built-in path
 */
const deltaOverrides = {
  custom: (key: string, index: number, chartData: LineChartProps['data']): number | null => {
    if (index === 0) return null;

    const prev = chartData[index - 1]?.[key];
    const curr = chartData[index]?.[key];

    if (typeof prev !== 'number' || typeof curr !== 'number' || prev === 0) return null;

    return ((curr - prev) / Math.abs(prev)) * 100;
  },

  divideByZero: (key: string, index: number, chartData: LineChartProps['data']): number | null => {
    if (index === 0) return null;

    const prev = chartData[index - 1]?.[key];
    const curr = chartData[index]?.[key];

    if (typeof prev !== 'number' || typeof curr !== 'number') return null;

    return ((curr - prev) / prev) * 100;
  },

  includesFirstPoint: (key: string, index: number, chartData: LineChartProps['data']): number | null => {
    const prev = chartData[Math.max(index - 1, 0)]?.[key];
    const curr = chartData[index]?.[key];

    if (typeof prev !== 'number' || typeof curr !== 'number' || prev === 0) return null;

    return ((curr - prev) / Math.abs(prev)) * 100;
  },
};

const Demo = (props: LineChartStoryProps & FixedContainerProps) => {
  const [measuredSize, setMeasuredSize] = React.useState<[number, number] | null>(null);
  const onClickHandler = () => {
    console.log('Clicked line chart');
  };
  const {
    aspect,
    hMax,
    hMin,
    onResize,
    plotWidth,
    plotHeight,
    withFixedContainer,
    useExplicitPlotWidth,
    highlightDots,
    dataType,
    titleFormat,
    deltaOverride,
    withInterpolatedGaps,
    xDomainPadding,
    withReferenceLine,
    withReferenceArea,
    referenceLineValue,
    referenceLineArea,
    referenceLineCount,
    referenceLinesOverlap,
    referenceAreaStart,
    referenceAreaEnd,
    referenceAreaUse,
    referenceAreaTitle,
    referenceAreaSubTitle,
    ...chartProps
  } = getPropsToChart(props);

  // A caller-supplied dataset (browser tests pass one through `loadPage`) wins over the
  // built-in one, so the knobs reshape what was handed in rather than replacing it.
  const suppliedData = (chartProps as LineChartProps).data;
  const groupKey = (chartProps as LineChartProps).groupKey ?? 'x';

  const chartData = React.useMemo(
    () =>
      dataPipeline(
        { highlightDots, withInterpolatedGaps, dataType },
        suppliedData ?? baseData,
      ),
    [suppliedData, highlightDots, withInterpolatedGaps, dataType],
  );

  const handleResize: NonNullable<LineChartProps['onResize']> = (size, entries) => {
    setMeasuredSize(size);
    onResize?.(size, entries);
  };

  const tooltipTitleFormatter =
    titleFormat && titleFormat !== 'off'
      ? titleFormats[titleFormat as keyof typeof titleFormats]
      : undefined;

  const getPercentDelta =
    deltaOverride && deltaOverride !== 'off'
      ? deltaOverrides[deltaOverride as keyof typeof deltaOverrides]
      : undefined;

  const xRangeWidth = useExplicitPlotWidth ? plotWidth : measuredSize?.[0];
  const xScale = React.useMemo(() => {
    if (!xDomainPadding || !xRangeWidth) return undefined;

    const [xMin, xMax] = minMax(chartData, groupKey);

    return scaleLinear()
      .range([0, xRangeWidth])
      .domain([xMin - xDomainPadding, xMax + xDomainPadding]);
  }, [xDomainPadding, xRangeWidth, chartData, groupKey]);

  const responsiveChartProps: LineChartProps = {
    ...(chartProps as LineChartProps),
    groupKey,
    data: chartData,
    aspect,
    hMax,
    hMin,
    onResize: handleResize,
    ...(useExplicitPlotWidth ? { plotWidth } : {}),
    ...(tooltipTitleFormatter ? { tooltipTitleFormatter } : {}),
    ...(getPercentDelta ? { getPercentDelta } : {}),
    ...(xScale ? { xScale } : {}),
  };

  if (withReferenceLine) {
    const firstValue = referenceLineValue ?? 3;
    const step = referenceLinesOverlap ? 0 : 5;

    responsiveChartProps.referenceLine = referenceLineCount
      ? Array.from({ length: referenceLineCount }, (_, i) => ({ value: firstValue + i * step, area: referenceLineArea }))
      : { value: firstValue, area: referenceLineArea };
  }

  if (withReferenceArea) {
    const use = referenceAreaUse ?? 'insight' as const;

    responsiveChartProps.referenceArea = {
      value: [referenceAreaStart ?? 12, referenceAreaEnd ?? 16],
      use,
      title: referenceAreaTitle || undefined,
      subTitle: referenceAreaSubTitle || undefined,
    };
  }

  const showResponsiveInfo = aspect || hMin || hMax || useExplicitPlotWidth;

  return (
    <>
      <Box
        border='1px solid #ddd'
        borderRadius='surface-rounded'
        resize='both'
        w={plotWidth}
        h={plotHeight}
        overflow={withFixedContainer ? undefined : 'auto'}
        pr={5}
      >
        <Chart.Line
          {...responsiveChartProps}
          aria-label='Line chart'
          onClickLine={onClickHandler}
        />
      </Box>
      {showResponsiveInfo && (
        <Box mt={2} data-testid='responsive-size'>
          Measured plot size: {measuredSize ? `${Math.round(measuredSize[0])} x ${Math.round(measuredSize[1])}` : 'not measured yet'}
        </Box>
      )}
    </>
  );
};

export const defaultProps = getChartProps<LineChartStoryProps>({
  groupKey: 'x',
  data: baseData,
  showDots: true,
  showLegend: true,
  useExplicitPlotWidth: false,
  highlightDots: 'none',
  dataType: 'none',
  withInterpolatedGaps: false,
  xDomainPadding: 0,
  titleFormat: 'off',
  deltaOverride: 'off',
  withReferenceLine: false,
  withReferenceArea: false,
  referenceLineValue: 3,
  referenceLinesOverlap: false,
  referenceAreaStart: 12,
  referenceAreaEnd: 16,
  referenceAreaTitle: '',
  referenceAreaSubTitle: '',
});

Demo.defaultProps = defaultProps;

export default Demo;
