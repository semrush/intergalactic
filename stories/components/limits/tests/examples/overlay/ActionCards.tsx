import type { NSLimits } from '@semcore/limits';
import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import type { defaults, actions, cards, cardActions } from './defaults';

type Args = typeof defaults & typeof actions & typeof cards & typeof cardActions;

function Demo(props: Args) {
  return (
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      cards={[
        {
          ...props.basicCard,
          cta: props.basicCta,
        },
        {
          ...props.guruCard,
          cta: props.guruCta,
        }]}
    />
  );
}

export default Demo;
