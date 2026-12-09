import { Flex } from '@semcore/ui/base-components';
import Button from '@semcore/ui/button';
import { Chart } from '@semcore/ui/d3-chart';
import React from 'react';

import VennMockData from '../../../__mocks__/venn';

const orders = [
  (val1: any, val2: any) => val2.radius - val1.radius,
  (val1: any, val2: any) => val1.radius - val2.radius,
];

const orientations = [Math.PI / 2, Math.PI];

const Demo = () => {
  const [orientation, setOrientation] = React.useState(0);
  const [order, setOrder] = React.useState(0);

  return (
    <Flex alignItems='flex-start' direction='column'>
      <Chart.Venn
        w={300}
        h={300}
        showLegend={false}
        data={data}
        orientation={orientations[orientation]}
        orientationOrder={orders[order]}
      />
      <Flex direction='row'>
        <Button onClick={() => setOrientation(Number(!orientation))} mr={2}>
          Switch orientation
        </Button>
        <Button onClick={() => setOrder(Number(!order))}>Switch order</Button>
      </Flex>
    </Flex>
  );
};

const data = VennMockData.SwitchOrder;

export default Demo;
