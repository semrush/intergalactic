import { LimitsModal } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';

import type { defaults, cards, cardActions } from '../../../__mocks__/defaults';

type ListArgs = typeof defaults & typeof cards & typeof cardActions;

function Demo(args: ListArgs) {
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
            ...args.basicCard,
            cta: args.basicCta,
          },
          {
            ...args.guruCard,
            cta: args.guruCta,
          }]}
      />
    </Box>
  );
}

export default Demo;
