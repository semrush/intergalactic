import { Flex } from '@semcore/ui/base-components';
import type { NSMiniChart } from '@semcore/ui/mini-chart';
import MiniChart from '@semcore/ui/mini-chart';
import React from 'react';

function getValue() {
  return Number((Math.random() * 100).toFixed(0));
}

function Row(props: { gauge: NSMiniChart.Score.Donut.GaugeState }) {
  const value = getValue();
  return (
    <Flex gap={6} alignItems='start'>
      <MiniChart.ScoreSemiDonut
        value={value}
        w={50}
        color={props.gauge === 'normal' ? undefined : `chart-data-${props.gauge}`}
        aria-hidden
      />
      <MiniChart.ScoreSemiDonut
        value={value}
        w={50}
        aria-hidden
        gauge={props.gauge}
      />
      <MiniChart.ScoreDonut
        value={value}
        w={50}
        aria-hidden
        color={props.gauge === 'normal' ? undefined : `chart-data-${props.gauge}`}
      />
      <MiniChart.ScoreDonut
        value={value}
        w={50}
        aria-hidden
        gauge={props.gauge}
      />
    </Flex>
  );
}

const Demo = () => {
  return (
    <Flex gap={6} direction='column' alignItems='start'>
      <Row gauge='normal' />
      <Row gauge='success' />
      <Row gauge='warning' />
      <Row gauge='critical' />
    </Flex>

  );
};

export default Demo;
