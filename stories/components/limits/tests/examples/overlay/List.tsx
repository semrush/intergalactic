import { LimitsOverlay } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';

import { actions, defaults, features, footerOptions, getSecondaryCta, getTrustLine, layoutOptions } from './defaults';
import { usageOptions } from '../usage/defaults';

type Args = typeof defaults & typeof actions & typeof features & typeof footerOptions & typeof usageOptions & typeof layoutOptions;

function Demo(props: Args) {
  const features = props.features.slice(0, props.itemsCount);
  const usage = props.showUsage
    ? { feature: props.usageFeature, value: props.usageValue, min: props.usageMin, max: props.usageMax, state: props.usageState }
    : undefined;

  return (
    <Box position='relative' w={props.w} h='100%'>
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
    </Box>
  );
}

Demo.defaultProps = { ...defaults, ...actions, ...features, ...footerOptions, ...usageOptions, showUsage: false, ...layoutOptions };

export default Demo;
