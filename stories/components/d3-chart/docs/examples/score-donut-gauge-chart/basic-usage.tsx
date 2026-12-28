import { Chart } from '@semcore/ui/d3-chart';
import React from 'react';

const Demo = () => {
  return (
    <div style={{ width: '360px' }}>
      <Chart.ScoreDonut
        plotWidth={180}
        plotHeight={180}
        data={{ value: 36 }}
        aria-label='Score donut chart'
        showTooltip={true}
        showLegend={true}
        gaugeState='critical'
        gaugeText='Problems'
      />
    </div>
  );
};

export default Demo;
