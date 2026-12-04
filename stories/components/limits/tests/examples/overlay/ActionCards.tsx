import { LimitsOverlay } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';

import { actions, cardActions, cards, cardsOptions, defaults, layoutOptions } from './defaults';

type Args = Omit<typeof defaults, 'trustLine'> & typeof actions & typeof cards & typeof cardActions & typeof cardsOptions & typeof layoutOptions;

/** Without `w` the overlay fills the story decorator, with `w` it gets a stand of that width. */
const withStand = (w: number | undefined, overlay: React.ReactElement) =>
  w ? <Box position='relative' w={w}>{overlay}</Box> : overlay;

function Demo(props: Args) {
  const allCards = [
    { ...props.basicCard, promoLabel: props.basicPromoLabel || undefined, cta: props.basicCta },
    { ...props.guruCard, promoLabel: props.guruPromoLabel || undefined, cta: props.guruCta },
  ].map((card) => ({ ...card, items: card.items.slice(0, props.itemsCount) }));

  return withStand(
    props.w,
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      cards={allCards.slice(-props.cardsCount)}
    />,
  );
}

const { trustLine: _trustLine, ...actionCardsDefaults } = defaults;

Demo.defaultProps = { ...actionCardsDefaults, ...actions, ...cards, ...cardActions, ...cardsOptions, ...layoutOptions };

export default Demo;
