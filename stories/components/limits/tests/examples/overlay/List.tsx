import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import { actions, defaults, features, footerOptions, getSecondaryCta, getTrustLine, layoutOptions } from './defaults';
import type { overlayExtended } from './defaults';
import { usageOptions } from '../usage/defaults';
// import type { defaults, actions, features } from '../../../__mocks__/defaults';

type Args = typeof defaults & typeof actions & typeof features & typeof footerOptions & typeof usageOptions & typeof layoutOptions;
// type Args = typeof defaults & typeof actions & typeof features & typeof overlayExtended;

function Demo(props: Args) {
  const features = props.features.slice(0, props.itemsCount);
  const usage = props.showUsage
    ? { feature: props.usageFeature, value: props.usageValue, min: props.usageMin, max: props.usageMax, state: props.usageState }
    : undefined;

  return (
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      trustLine={getTrustLine(props.trustLine, props.trustLineDescription)}
      features={features}
      primaryCta={props.primaryCta}
      secondaryCta={getSecondaryCta(props.secondaryCtaView, props.secondaryCta)}
      usage={usage}
    />
  );
}

Demo.defaultProps = { ...defaults, ...actions, ...features, ...footerOptions, ...usageOptions, showUsage: false, ...layoutOptions };

export default Demo;
