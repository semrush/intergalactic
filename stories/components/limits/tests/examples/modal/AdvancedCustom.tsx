import type { NSLimits } from '@semcore/limits';
import { LimitsModal } from '@semcore/limits';
import { Box, Flex } from '@semcore/ui/base-components';
import React from 'react';
import { fn } from 'storybook/test';

import type { actions, defaults, steps } from './defaults';
import { getItems } from './defaults';

const onPrimary = fn();
const onSecondary = fn();

type ListArgs = typeof defaults & typeof actions & { steps: typeof steps };

function Demo(args: ListArgs) {
  return (
    <Box p={3}>
      <LimitsModal
        visible={true}
        title={args.title}
        description={args.description}
        locale={args.locale}
        trustLine={args.trustLine}
        primaryCta={{ text: args.primaryLabel, action: onPrimary }}
        secondaryCta={{ text: args.secondaryLabel, action: onSecondary }}
        features={getItems()}
        advancedCustom={(
          <Flex w='100%' h='100%' alignItems='center' justifyContent='center'>
            Place for your custom image or message
          </Flex>
        )}
      />
    </Box>
  );
}

export default Demo;
