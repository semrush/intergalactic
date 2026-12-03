import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import type { defaults, actions, cards } from './defaults';

type Args = typeof defaults & typeof actions & typeof cards;

function Demo(props: Args) {
  return (
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      trustLine={props.trustLine}
      cards={[props.basicCard, props.guruCard]}
      primaryCta={props.primaryCta}
      secondaryCta={props.secondaryCta}
    />
  );
}

export default Demo;
