import { Box } from '@semcore/ui/base-components';
import { Chart } from '@semcore/ui/d3-chart';
import TabLine from '@semcore/ui/tab-line';
import React from 'react';

import VennMockData from '../../../__mocks__/venn';

const Demo = () => {
  const [value, setValue] = React.useState(2);

  return (
    <>
      <TabLine value={value} onChange={setValue} aria-label='Venn charts'>
        <TabLine.Item value={1} id='venn-tab-1' aria-controls='venn-panel-1'>
          First chart
        </TabLine.Item>
        <TabLine.Item value={2} id='venn-tab-2' aria-controls='venn-panel-2'>
          Second chart
        </TabLine.Item>
      </TabLine>
      {[1, 2].map((tab) => (
        <Box
          key={tab}
          id={`venn-panel-${tab}`}
          role='tabpanel'
          aria-labelledby={`venn-tab-${tab}`}
          hidden={value !== tab}
          pt={4}
        >
          <Chart.Venn
            data={VennMockData.Default}
            plotWidth={400}
            plotHeight={300}
            aria-label={`Venn chart ${tab}`}
            data-testid={`venn-chart-${tab}`}
          />
        </Box>
      ))}
    </>
  );
};

export default Demo;
