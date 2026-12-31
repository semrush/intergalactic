import { Flex } from '@semcore/ui/base-components';
import { Chart } from '@semcore/ui/d3-chart';
import React from 'react';

const Demo = () => {
  return (
    <Flex gap={16} flexWrap={true}>
      <Chart.ScoreDonut
        w={180}
        h={90}
        data={{ value: 52 }}
        halfsize
        aria-label='Score donut chart with benchmark'
        gaugeState='normal'
        benchmark={68}
      />
      <Chart.ScoreDonut
        w={180}
        h={90}
        data={{ value: 38 }}
        halfsize
        aria-label='Score donut chart with accent benchmark'
        gaugeState='warning'
      />
    </Flex>
  );
};

export default Demo;
