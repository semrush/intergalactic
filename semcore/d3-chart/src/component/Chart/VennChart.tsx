import { createComponent } from '@semcore/core';
import i18nEnhance from '@semcore/core/lib/utils/enhances/i18nEnhance';
import { Text } from '@semcore/typography';
import { scaleLinear } from 'd3-scale';
import React from 'react';

// @ts-ignore
import { Venn } from '../..';
import type { ChartState } from './AbstractChart/AbstractChart';
import { AbstractChart } from './AbstractChart/AbstractChart';
import type { VennChartData, VennChartDefaultProps, VennChartProps, VennChartType } from './VennChart.type';
import { localizedMessages } from '../../translations/__intergalactic-dynamic-locales';
import type { LegendItem } from '../ChartLegend/LegendItem/LegendItem.type';

class VennChartComponent extends AbstractChart<
  VennChartData,
  VennChartProps,
  typeof VennChartComponent.enhance,
  {},
  ChartState,
  VennChartDefaultProps
> {
  static displayName = 'Chart.Venn';

  static defaultProps: VennChartDefaultProps = {
    direction: 'row-reverse',
    alignItems: 'flex-start',
    marginY: 0,
    marginX: 0,
    locale: 'en',
    orientation: Math.PI / 2,
    orientationOrder: (c1, c2) => c2.radius - c1.radius,
    minRadius: 6,
  };

  static enhance = [i18nEnhance(localizedMessages)] as const;

  private readonly KEY_DELIMITER = '/';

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

  protected get dataKeys(): string[] {
    const { data } = this.props;

    const legendKeys: string[] = Object.keys(data).filter((item) => {
      const isIntersection = /\//.test(item);

      return !isIntersection;
    });

    return legendKeys;
  }

  defaultLegendProps() {
    return {
      legendType: 'Table' as const,
    };
  }

  renderChart() {
    const { data, onClickVennItem, orientation, orientationOrder, minRadius } = this.asProps;
    const { dataDefinitions, highlightedItem } = this.state;

    const checkedLegendItems = dataDefinitions.filter((item) => item.checked);
    const checkedLegendItemsMap = checkedLegendItems.reduce<Record<string, LegendItem>>(
      (result, item) => {
        result[item.id] = item;

        return result;
      },
      {},
    );

    let intersectionName: string[] = [];
    let maxIntersection = -Infinity;

    Object.keys(data).forEach((dataKey) => {
      const intersections = dataKey.split(this.KEY_DELIMITER);

      const hasDisabledItems = intersections.some((key) => {
        return checkedLegendItemsMap[key] === undefined;
      });

      if (hasDisabledItems || intersections.length <= 1) return;

      if (intersections.length > maxIntersection) {
        intersectionName = intersections;
        maxIntersection = intersections.length;
      }
    });

    const intersectionKey = intersectionName.join(this.KEY_DELIMITER);

    const intersections = Object.keys(data).reduce<string[]>((result, dataKey) => {
      const isIntersection = /\//.test(dataKey);

      if (isIntersection) {
        result.push(dataKey);
      }

      return result;
    }, []);

    return (
      <Venn onClick={onClickVennItem} orientation={orientation} orientationOrder={orientationOrder} minRadius={minRadius}>
        {checkedLegendItems.map((item, index) => {
          return (
            <Venn.Circle
              key={item.id}
              dataKey={item.id}
              name={item.label}
              color={item.color}
              transparent={highlightedItem !== -1 && highlightedItem !== index}
            />
          );
        })}

        {/* {intersectionName.length > 0 && ( */}
        {/*  <Venn.Intersection */}
        {/*    key={intersectionKey} */}
        {/*    dataKey={intersectionKey} */}
        {/*    name={intersectionName.map((id) => { */}
        {/*      return dataDefinitions.find((legendItem) => legendItem.id === id)?.label || ''; */}
        {/*    }).join(' & ')} */}
        {/*  /> */}
        {/* )} */}

        {intersections.map((intersectionKey) => {
          const intersectionKeys = intersectionKey.split('/');

          const hasDisabledItems = intersectionKeys.some((key) => {
            return checkedLegendItemsMap[key] === undefined;
          });

          if (hasDisabledItems) {
            return null;
          }

          const name = intersectionKeys
            .map((id) => {
              return dataDefinitions.find((legendItem) => legendItem.id === id)?.label || '';
            })
            .join(' & ');

          return <Venn.Intersection key={intersectionKey} dataKey={intersectionKey} name={name} />;
        })}

      </Venn>
    );
  }

  renderTooltip() {
    return (
      <Venn.Tooltip>
        {({ name, dataKey, data }: any) => {
          return {
            children: (
              <>
                <Venn.Tooltip.Title>{this.tooltipTitleFormatter(name)}</Venn.Tooltip.Title>
                <Text bold>{this.tooltipValueFormatter(data[dataKey])}</Text>
              </>
            ),
          };
        }}
      </Venn.Tooltip>
    );
  }

  protected getLegendAriaLabel(): string {
    return this.asProps.getI18nText('legendForChart', { chartType: 'Venn' });
  }
}

/**
 * VennChart
 *
 * {@link https://developer.semrush.com/intergalactic/data-display/venn-chart/venn-chart-api/|API} | {@link https://developer.semrush.com/intergalactic/data-display/venn-chart/venn-chart-code/|Examples}
 */
export const VennChart = createComponent<
  VennChartType,
  typeof VennChartComponent
>(VennChartComponent);
