import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import { getSecondaryCta, getTrustLine } from './defaults';
import type { defaults, actions, cards, cardsOptions, footerOptions } from './defaults';

type Args = typeof defaults & typeof actions & typeof cards & typeof cardsOptions & typeof footerOptions;

function Demo(props: Args) {
  const allCards = [
    { ...props.basicCard, promoLabel: props.basicPromoLabel || undefined },
    { ...props.guruCard, promoLabel: props.guruPromoLabel || undefined },
  ];

  return (
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      trustLine={getTrustLine(props.trustLine, props.trustLineDescription)}
      cards={allCards.slice(-props.cardsCount)}
      primaryCta={props.primaryCta}
      secondaryCta={getSecondaryCta(props.secondaryCtaView, props.secondaryCta)}
    />
  );
}

export default Demo;
