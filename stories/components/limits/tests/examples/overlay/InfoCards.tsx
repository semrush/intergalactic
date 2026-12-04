import { LimitsOverlay } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';

import { actions, cards, cardsOptions, defaults, footerOptions, getSecondaryCta, getTrustLine, layoutOptions } from './defaults';

type Args = typeof defaults & typeof actions & typeof cards & typeof cardsOptions & typeof footerOptions & typeof layoutOptions;

/** Without `w` the overlay fills the story decorator, with `w` it gets a stand of that width. */
const withStand = (w: number | undefined, overlay: React.ReactElement) =>
  w ? <Box position='relative' w={w}>{overlay}</Box> : overlay;

function Demo(props: Args) {
  const allCards = [
    { ...props.basicCard, promoLabel: props.basicPromoLabel || undefined },
    { ...props.guruCard, promoLabel: props.guruPromoLabel || undefined },
  ].map((card) => ({ ...card, items: card.items.slice(0, props.itemsCount) }));

  return withStand(
    props.w,
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      trustLine={getTrustLine(props.trustLine, props.trustLineDescription)}
      cards={allCards.slice(-props.cardsCount)}
      primaryCta={props.primaryCta}
      secondaryCta={getSecondaryCta(props.secondaryCtaView, props.secondaryCta)}
    />,
  );
}

Demo.defaultProps = { ...defaults, ...actions, ...cards, ...cardsOptions, ...footerOptions, ...layoutOptions };

export default Demo;
