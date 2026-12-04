import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import { getSecondaryCta, getTrustLine } from './defaults';
import type { defaults, actions, features, footerOptions } from './defaults';
import type { usageOptions } from '../usage/defaults';

type Args = typeof defaults & typeof actions & typeof features & typeof footerOptions & typeof usageOptions;

function Demo(props: Args) {
  return (
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      trustLine={getTrustLine(props.trustLine, props.trustLineDescription)}
      features={props.features}
      primaryCta={props.primaryCta}
      secondaryCta={getSecondaryCta(props.secondaryCtaView, props.secondaryCta)}
      usage={props.showUsage
        ? { feature: props.usageFeature, value: props.usageValue, min: props.usageMin, max: props.usageMax, state: props.usageState }
        : undefined}
    />
  );
}

export default Demo;
