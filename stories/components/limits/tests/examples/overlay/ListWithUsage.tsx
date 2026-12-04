import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import type { overlayExtended } from './defaults';
import type { defaults, actions, features } from '../../../__mocks__/defaults';
import type { defaults as usageDefaults } from '../usage/defaults';

type Args = typeof defaults & typeof actions & typeof features & { usage: typeof usageDefaults } & typeof overlayExtended;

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
      usage={props.usage}
    />
  );
}

export default Demo;
