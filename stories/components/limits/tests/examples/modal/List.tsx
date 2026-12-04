import type { NSLimits } from '@semcore/limits';
import { LimitsModal } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';

import type { additionalLink } from './defaults';
import type { actions, defaults, features, trustLine } from '../../../__mocks__/defaults';

type ListArgs = typeof defaults & typeof actions & typeof features & typeof additionalLink & typeof trustLine.args;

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
      />
    </Box>
  );
}

export default Demo;
