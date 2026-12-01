import type { NSLimits } from '@semcore/limits';
import { LimitsModal } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import Button from '@semcore/ui/button';
import Link from '@semcore/ui/link';
import React from 'react';

type Props = {};

const Demo = (props: Props) => {
  console.log('rerender', props);
  return (
    <Box p={3}>
      <LimitsModal visible={true} advanced={true} />
    </Box>
  );
};

// export const defaultProps: Props = {
//
// };

export default Demo;
