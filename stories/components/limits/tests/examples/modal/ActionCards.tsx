import type { NSLimits } from '@semcore/limits';
import { LimitsModal } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';
import { fn } from 'storybook/test';

import type { actions, defaults, cards } from './defaults';
import { getItems } from './defaults';

const onPrimary = fn();
const onSecondary = fn();

type ListArgs = typeof defaults & typeof actions & typeof cards;

function Demo(args: ListArgs) {
  const limits = getItems();
  const primaryCta = { text: args.guruLabel, action: onPrimary };
  const secondaryCta = { text: args.basicLabel, action: onSecondary };

  return (
    <Box p={3}>
      <LimitsModal
        visible={true}
        title={args.title}
        description={args.description}
        locale={args.locale}
        trustLine={args.trustLine}
        cards={[
          {
            title: args.basicTitle,
            price: args.basicPrice,
            theme: 'neutral',
            cta: secondaryCta,
            items: limits.map(({ description, changes }) => ({ description, count: changes[0] })),
          },
          {
            title: args.guruTitle,
            price: args.guruPrice,
            theme: 'accent',
            cta: primaryCta,
            items: limits.map(({ description, changes }) => ({ description, count: changes[1] })),
          },
        ]}
      />
    </Box>
  );
}

export default Demo;
