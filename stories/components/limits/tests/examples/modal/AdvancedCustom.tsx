import { LimitsModal } from '@semcore/limits';
import { Box, Flex } from '@semcore/ui/base-components';
import React from 'react';

import type { additionalLink } from './defaults';
import type { actions, defaults, features } from '../../../__mocks__/defaults';

type ListArgs = typeof defaults & typeof actions & typeof features & typeof additionalLink;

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
        additionalLink={args.additionalLink}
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
