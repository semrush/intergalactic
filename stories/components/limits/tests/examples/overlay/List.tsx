import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import type { defaults, actions, features } from './defaults';

type Args = typeof defaults & typeof actions & typeof features;

function Demo(props: Args) {
  return (
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      trustLine={props.trustLine}
      features={props.features}
      primaryCta={props.primaryCta}
      secondaryCta={props.secondaryCta}
    />
  );
}

export default Demo;
