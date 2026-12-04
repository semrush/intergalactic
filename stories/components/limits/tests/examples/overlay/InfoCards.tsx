import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import type { overlayExtended } from './defaults';
import type { defaults, actions, cards } from '../../../__mocks__/defaults';

type Args = typeof defaults & typeof actions & typeof cards & typeof overlayExtended;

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
