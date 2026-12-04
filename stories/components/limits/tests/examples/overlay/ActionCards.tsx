import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import type { defaults, actions, cards, cardActions, cardsOptions } from './defaults';

type Args = Omit<typeof defaults, 'trustLine'> & typeof actions & typeof cards & typeof cardActions & typeof cardsOptions;

function Demo(props: Args) {
  const allCards = [
    { ...props.basicCard, promoLabel: props.basicPromoLabel || undefined, cta: props.basicCta },
    { ...props.guruCard, promoLabel: props.guruPromoLabel || undefined, cta: props.guruCta },
  ];

  return (
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      cards={allCards.slice(-props.cardsCount)}
    />
  );
}

export default Demo;
