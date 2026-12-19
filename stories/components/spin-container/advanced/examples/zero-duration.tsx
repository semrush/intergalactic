import { Box, Flex } from '@semcore/ui/base-components';
import Button from '@semcore/ui/button';
import SpinContainer from '@semcore/ui/spin-container';
import type { NSSpinContainer } from '@semcore/ui/spin-container';
import { Text } from '@semcore/ui/typography';
import React from 'react';

const LOADING_TIME = 200;

type ExampleProps = Pick<NSSpinContainer.Props, 'duration'>;

const Demo = ({ duration }: ExampleProps) => {
  const [loading, setLoading] = React.useState(false);
  const [clicks, setClicks] = React.useState(0);

  const startLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), LOADING_TIME);
  };

  return (
    <Flex direction='column' gap={3} w={320}>
      <Text size={200}>Button clicks: {clicks}</Text>

      <SpinContainer duration={duration} loading={loading}>
        <SpinContainer.Content>
          <Box p={3}>
            <Button onClick={() => setClicks((count) => count + 1)}>Click me</Button>
          </Box>
        </SpinContainer.Content>
        <SpinContainer.Overlay />
      </SpinContainer>

      <Button onClick={startLoading} disabled={loading}>
        {loading ? 'Loading…' : `Trigger spinner (${duration}ms)`}
      </Button>
    </Flex>
  );
};

export const defaultZeroDurationProps: ExampleProps = {
  duration: 0,
};

Demo.defaultProps = defaultZeroDurationProps;
export default Demo;
