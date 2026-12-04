import { LimitsOverlay } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';

import { actions, defaults, features, footerOptions, getSecondaryCta, getTrustLine, layoutOptions } from './defaults';
import { usageOptions } from '../usage/defaults';

type Args = typeof defaults & typeof actions & typeof features & typeof footerOptions & typeof usageOptions & typeof layoutOptions;

/** Without `w` the overlay fills the story decorator, with `w` it gets a stand of that width. */
const withStand = (w: number | undefined, overlay: React.ReactElement) =>
  w ? <Box position='relative' w={w}>{overlay}</Box> : overlay;

function Demo(props: Args) {
  return withStand(
    props.w,
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      trustLine={getTrustLine(props.trustLine, props.trustLineDescription)}
      features={props.features.slice(0, props.itemsCount)}
      primaryCta={props.primaryCta}
      secondaryCta={getSecondaryCta(props.secondaryCtaView, props.secondaryCta)}
      usage={props.showUsage
        ? { feature: props.usageFeature, value: props.usageValue, min: props.usageMin, max: props.usageMax, state: props.usageState }
        : undefined}
    />,
  );
}

Demo.defaultProps = { ...defaults, ...actions, ...features, ...footerOptions, ...usageOptions, showUsage: false, ...layoutOptions };

export default Demo;
