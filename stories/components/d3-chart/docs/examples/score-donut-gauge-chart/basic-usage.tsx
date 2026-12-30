import { Flex } from '@semcore/ui/base-components';
import { Chart } from '@semcore/ui/d3-chart';
import React from 'react';

const Demo = () => {
  return (
    <Flex gap={16} flexWrap={true}>
      <Chart.ScoreDonut
        w={180}
        h={180}
        data={{ value: 76 }}
        aria-label='Success Score donut chart'
        gaugeState='success'
      />
      <Chart.ScoreDonut
        w={180}
        h={180}
        data={{ value: 26 }}
        aria-label='Score donut chart'
        gaugeState='critical'
        gaugeText='Problems'
        benchmark={80}
        benchmarkTheme='accent'
      />
    </Flex>
  );
};

export default Demo;
