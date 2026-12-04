import { LimitsModal } from '@semcore/limits';
import { Box, Flex } from '@semcore/ui/base-components';
import React from 'react';

import type { actions, defaults, features } from '../../../__mocks__/defaults';
import type { defaults as usageDefaults } from '../usage/defaults';

type ListArgs = typeof defaults & typeof actions & typeof features & { usage: typeof usageDefaults };

function Demo(args: ListArgs) {
  return (
    <Box p={3}>
      <LimitsModal
        visible={true}
        title={args.title}
        description={args.description}
        locale={args.locale}
        trustLine={args.trustLine}
        primaryCta={args.primaryCta}
        secondaryCta={args.secondaryCta}
        features={args.features}
        usage={args.usage}
        advancedImage={(
          <Flex w='400px' h='150px' alignItems='center' justifyContent='center'>
            Place for your custom image or message
          </Flex>
        )}
      />
    </Box>
  );
}

export default Demo;
