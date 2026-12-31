import { Flex } from '@semcore/base-components';
import { createComponent } from '@semcore/core';
import i18nEnhance from '@semcore/core/lib/utils/enhances/i18nEnhance';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import { Text } from '@semcore/typography';
import { scaleLinear } from 'd3-scale';
import React from 'react';

import { Benchmark } from './Benchmark';
import type { ScoreDonutChartData, ScoreDonutChartDefaultProps, ScoreDonutChartProps, ScoreDonutChartType } from './ScoreDonutChart.type';
// @ts-ignore
import { Donut } from '../../..';
import { DefaultStrokePattern } from '../../../Pattern';
import { localizedMessages } from '../../../translations/__intergalactic-dynamic-locales';
import type { LegendItem } from '../../ChartLegend/LegendItem/LegendItem.type';
import { AbstractChart } from '../AbstractChart/AbstractChart';
import type { ChartState } from '../AbstractChart/AbstractChart';

class ScoreDonutChartComponent extends AbstractChart<
  ScoreDonutChartData,
  ScoreDonutChartProps,
  typeof ScoreDonutChartComponent.enhance,
  {},
  ChartState,
  ScoreDonutChartDefaultProps
> {
  static displayName = 'Chart.ScoreDonut';
  static defaultProps = {
    direction: 'row-reverse',
    alignItems: 'flex-start',
    marginX: 0,
    marginY: 0,
    locale: 'en',
  } as const;

  static enhance = [i18nEnhance(localizedMessages), uniqueIDEnhancement()] as const;

  protected override getDefaultDataDefinitions(): Array<LegendItem & ({ columns: React.ReactNode[] } | { rows: React.ReactNode[] })> {
    const { data, legendProps } = this.props;

    const legendData = legendProps?.legendMap?.value;

    // @ts-expect-error will fill columns or rows later
    const dataDefinition: LegendItem & ({ columns: Array<React.ReactNode> } | { rows: Array<React.ReactNode> }) = {
      id: 'value',
      label: legendData?.label ?? 'value',
      icon: legendData?.icon ?? undefined,
      checked: legendData?.defaultChecked ?? true,
      color: this.resolveColor('value', 0),
    };

    if (legendData?.additionalInfo || legendData?.count) {
      dataDefinition.additionalInfo = legendData.additionalInfo
        ? { label: legendData.additionalInfo }
        : legendData.count
          ? { count: legendData.count }
          : undefined;
    }

    if (legendData && 'rows' in legendData && !('columns' in dataDefinition)) {
      dataDefinition.rows = legendData.rows || [];
    } else if (legendData && 'columns' in legendData && !('rows' in dataDefinition)) {
      dataDefinition.columns = legendData.columns || [];
    } else if (!('rows' in dataDefinition)) {
      const value = data.value;
      const percent = value.toFixed(2);

      dataDefinition.columns = [
        <Text key='percent' use='secondary'>
          {percent !== undefined ? `${percent}%` : ''}
        </Text>,
        <Text key='value' use='primary'>
          {value}
        </Text>,
      ];
    }

    return [dataDefinition];
  }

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
      shape: 'Circle' as const,
    };
  }

  getGaugeFill() {
    const { gaugeState } = this.asProps;

    if (!gaugeState) {
      return '';
    }

    switch (gaugeState) {
      case 'success':
        return '--intergalactic-chart-data-success';
      case 'normal':
        return '--intergalactic-chart-data-normal';
      case 'warning':
        return '--intergalactic-chart-data-warning';
      case 'critical':
        return '--intergalactic-chart-data-critical';
      default: {
        const gs: never = gaugeState;

        throw new Error(`Unsupported [${gs}] gauge state.`);
      }
    }
  }

  getGaugeText(gaugeState: Exclude<typeof this.asProps['gaugeState'], undefined>) {
    const { getI18nText } = this.asProps;

    switch (gaugeState) {
      case 'success':
        return getI18nText('d3Chart.ScoreDonut.Gauge.success');
      case 'normal':
        return getI18nText('d3Chart.ScoreDonut.Gauge.normal');
      case 'warning':
        return getI18nText('d3Chart.ScoreDonut.Gauge.warning');
      case 'critical':
        return getI18nText('d3Chart.ScoreDonut.Gauge.critical');
      default: {
        const gs: never = gaugeState;

        throw new Error(`Unsupported [${gs}] gauge state.`);
      }
    }
  }

  renderGaugeText() {
    const { gaugeText, gaugeState } = this.asProps;

    if (!gaugeState) return null;

    const text = gaugeText ?? this.getGaugeText(gaugeState);

    return (
      <Donut.Label innerFlexHeight={this.plotHeight}>
        <div>
          <Text size={200} medium={true}>{this.data.value}</Text>
          <Text size={200} use='secondary'>&nbsp;/ 100</Text>
        </div>
        <Text size={500} semibold={true} use='primary'>{text}</Text>
      </Donut.Label>
    );
  }

  renderBenchmark(value: number) {
    const { benchmarkTheme, innerRadius, halfsize } = this.asProps;
    return (
      <Benchmark
        value={value}
        theme={benchmarkTheme ?? 'default'}
        innerRadius={innerRadius}
        halfSize={Boolean(halfsize)}
        size={[this.plotWidth, this.plotHeight]}
      />
    );
  }

  renderChart() {
    const { innerRadius, halfsize, innerLabel, onClickPie, uid, gaugeState, benchmark } = this.asProps;
    const { dataDefinitions } = this.state;

    const checkedLegendItems = dataDefinitions.filter((item) => item.checked);

    this.dataHintsHandlers.establishDataType('values-set');
    this.dataHintsHandlers.describeValueEntity('', `${this.data.value}%`);

    return (
      <Donut onClick={onClickPie} halfsize={halfsize} innerRadius={innerRadius}>
        {checkedLegendItems.map((item, index) => {
          return (
            <Donut.Pie
              key={item.id}
              dataKey={item.id}
              name={item.label}
              color={item.color}
              transparent={false}
              dataHintsHandler={{
                establishDataType: () => {
                },
                describeValueEntity: () => {
                },
              }}
              gauge={this.getGaugeFill()}
            />
          );
        })}
        <DefaultStrokePattern id={`${uid}-mask`} halfsize={halfsize} />
        <Donut.Pie
          dataKey='other'
          color='chart-data-null'
          mask={`url(#${uid}-mask)`}
          uid={uid}
          patterns={false}
          transparent={false}
          dataHintsHandler={{
            establishDataType: () => {
            },
            describeValueEntity: () => {
            },
          }}
        />
        {innerLabel && (
          <Donut.Label innerFlexHeight={this.plotHeight}>
            <Text size={500} semibold={true}>{innerLabel[0]}</Text>
            <Text size={200} use='secondary'>{innerLabel[1]}</Text>
          </Donut.Label>
        )}
        {gaugeState && this.renderGaugeText()}
        {benchmark !== undefined && this.renderBenchmark(benchmark)}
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

          if (!title) {
            return {
              visible: false,
            };
          }

          return {
            children: (
              <>
                <Donut.Tooltip.Title>{this.tooltipTitleFormatter(title?.label || dataKey)}</Donut.Tooltip.Title>
                <Flex justifyContent='space-between'>
                  <Text bold>{this.tooltipValueFormatter(data.value)}</Text>
                </Flex>
              </>
            ),
          };
        }}
      </Donut.Tooltip>
    );
  }

  protected override get data() {
    return {
      value: this.asProps.data.value,
      other: 100 - this.asProps.data.value,
    };
  }

  protected getLegendAriaLabel(): string {
    return this.asProps.getI18nText('legendForChart', { chartType: 'ScoreDonut' });
  }
}

/**
   * ScoreDonutChart
   *
   * {@link https://developer.semrush.com/intergalactic/data-display/donut-chart/donut-chart-api/#chartscoredonut|API} | {@link https://developer.semrush.com/intergalactic/data-display/donut-chart/donut-chart-code/#score-donut|Examples}
   */
export const ScoreDonutChart = createComponent<
  ScoreDonutChartType,
  typeof ScoreDonutChartComponent
>(ScoreDonutChartComponent);
