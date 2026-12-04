import { LimitsModal } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';

import type { actions, defaults, cards, features } from '../../../__mocks__/defaults';

type ListArgs = typeof defaults & typeof actions & typeof cards & typeof features;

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
        cards={[
          args.basicCard,
          args.guruCard,
        ]}
      />
    </Box>
  );
}

export default Demo;
