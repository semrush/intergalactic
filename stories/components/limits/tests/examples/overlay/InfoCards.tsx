import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import { overlayExtended, actions, cards, cardsOptions, defaults, footerOptions, getSecondaryCta, getTrustLine, layoutOptions } from './defaults';
// import { actions, cards, cardsOptions, defaults, footerOptions, getSecondaryCta, getTrustLine, layoutOptions } from '../../../__mocks__/defaults';

type Args = typeof defaults & typeof actions & typeof cards & typeof cardsOptions & typeof footerOptions & typeof layoutOptions;
// type Args = typeof defaults & typeof actions & typeof cards & typeof overlayExtended;

function Demo(props: Args) {
  const basic = {
    ...props.basicCard,
    items: props.basicCard.items.slice(0, props.itemsCount),
    promoLabel: props.basicPromoLabel || undefined,
  };
  const guru = {
    ...props.guruCard,
    items: props.guruCard.items.slice(0, props.itemsCount),
    promoLabel: props.guruPromoLabel || undefined,
  };
  const cards = props.cardsCount === 1 ? [guru] : [basic, guru];

  return (
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      trustLine={getTrustLine(props.trustLine, props.trustLineDescription)}
      cards={cards}
      primaryCta={props.primaryCta}
      secondaryCta={getSecondaryCta(props.secondaryCtaView, props.secondaryCta)}
    />
  );
}

Demo.defaultProps = { ...defaults, ...actions, ...cards, ...cardsOptions, ...footerOptions, ...layoutOptions };

export default Demo;
