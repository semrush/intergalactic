import { Flex } from '@semcore/base-components';
import { createComponent } from '@semcore/core';
import i18nEnhance from '@semcore/core/lib/utils/enhances/i18nEnhance';
import { Text } from '@semcore/typography';
import { scaleLinear } from 'd3-scale';
import React from 'react';

import type { DonutChartData, DonutChartDefaultProps, DonutChartProps, DonutChartType } from './DonutChart.type';
// @ts-ignore
import { Donut } from '../../..';
import { localizedMessages } from '../../../translations/__intergalactic-dynamic-locales';
import type { ChartState } from '../AbstractChart/AbstractChart';
import { AbstractChart } from '../AbstractChart/AbstractChart';

class DonutChartComponent extends AbstractChart<
  DonutChartData,
  DonutChartProps,
  typeof DonutChartComponent.enhance,
  {},
  ChartState,
  DonutChartDefaultProps
> {
  static displayName = 'Chart.Donut';
  static defaultProps = {
    direction: 'row-reverse',
    alignItems: 'flex-start',
    marginX: 0,
    marginY: 0,
    locale: 'en',
  } as const;

  static enhance = [i18nEnhance(localizedMessages)] as const;

  get xScale() {
    const { xScale } = this.asProps;

    if (xScale) {
      return xScale;
    }

    return scaleLinear();
  }

  get yScale() {
    const { yScale } = this.asProps;

    if (yScale) {
      return yScale;
    }

    return scaleLinear();
  }

  defaultLegendProps() {
    return {
      legendType: 'Table' as const,
    };
  }

  renderChart() {
    const { innerRadius, halfsize, innerLabel, onClickPie } = this.asProps;
    const { dataDefinitions, highlightedItem } = this.state;

    const checkedLegendItems = dataDefinitions.filter((item) => item.checked);

    return (
      <Donut onClick={onClickPie} halfsize={halfsize} innerRadius={innerRadius}>
        {checkedLegendItems.length === 0 && <Donut.EmptyData />}
        {dataDefinitions.map((item, index) => {
          if (!item.checked) {
            return null;
          }

          return (
            <Donut.Pie
              key={item.id}
              dataKey={item.id}
              name={item.label}
              color={item.color}
              transparent={highlightedItem !== -1 && highlightedItem !== index}
              onMouseOver={() => {
                this.setState({ highlightedItem: index });
              }}
              onMouseOut={() => {
                this.setState({ highlightedItem: -1 });
              }}
            />
          );
        })}
        {innerLabel && (
          <Donut.Label innerFlexHeight={this.plotHeight}>
            <Text size={500} semibold={true} style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}>{innerLabel[0]}</Text>
            <Text size={200} use='secondary'>{innerLabel[1]}</Text>
          </Donut.Label>
        )}
      </Donut>
    );
  }

  renderTooltip() {
    const { data } = this.asProps;
    const { dataDefinitions } = this.state;

    return (
      <Donut.Tooltip>
        {({ dataKey }: any) => {
          const title = dataDefinitions.find((item) => item.id === dataKey);

          return {
            children: (
              <>
                <Donut.Tooltip.Title>{this.tooltipTitleFormatter(title?.label || dataKey)}</Donut.Tooltip.Title>
                <Flex justifyContent='space-between'>
                  <Text bold>{this.tooltipValueFormatter(data[dataKey])}</Text>
                </Flex>
              </>
            ),
          };
        }}
      </Donut.Tooltip>
    );
  }

  protected getLegendAriaLabel(): string {
    return this.asProps.getI18nText('legendForChart', { chartType: 'Donut' });
  }
}

/**
 * DonutChart
 *
 * {@link https://developer.semrush.com/intergalactic/data-display/donut-chart/donut-chart-api/|API} | {@link https://developer.semrush.com/intergalactic/data-display/donut-chart/donut-chart-code/|Examples}
 */
export const DonutChart = createComponent<
  DonutChartType,
  typeof DonutChartComponent
>(DonutChartComponent);
