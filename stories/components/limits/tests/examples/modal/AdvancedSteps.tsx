import { LimitsModal } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';

import type { steps } from './defaults';
import type { actions, defaults, features } from '../../../__mocks__/defaults';

type ListArgs = typeof defaults & typeof actions & typeof features & { steps: typeof steps };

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
        advancedSteps={args.steps && {
          title: args.steps.title,
          current: args.steps.current,
          selected: args.steps.selected,
          normal: args.steps.normal,
        }}
      />
    </Box>
  );
}

export default Demo;
