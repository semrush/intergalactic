import { Box, Flex } from '@semcore/ui/base-components';
import Card from '@semcore/ui/card';
import { Text } from '@semcore/ui/typography';
import React from 'react';

import LimitsOverlay from '../../../../../components/limits/docs/examples/overlay';

export function PaywallMessage() {
  return (
    <Box position='relative' w='100%'>
      <Card w='100%' h={440}>
        <Card.Header>
          <Card.Title tag='h3'>Something interesting</Card.Title>
        </Card.Header>
        <Card.Body tag={Flex} direction='column'>
          <Text size={300} my={3} semibold>
            This is a paragraph with fs-300 font size. It's so big that even my neighbor's cat can read it from across the street.
          </Text>
        </Card.Body>
      </Card>

      <LimitsOverlay />
    </Box>
  );
}
