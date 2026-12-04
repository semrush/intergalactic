import { LimitsOverlay } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';

import { actions, cardActions, cards, cardsOptions, defaults, layoutOptions } from './defaults';

type Args = Omit<typeof defaults, 'trustLine'> & typeof actions & typeof cards & typeof cardActions & typeof cardsOptions & typeof layoutOptions;

function Demo(props: Args) {
  const basic = {
    ...props.basicCard,
    items: props.basicCard.items.slice(0, props.itemsCount),
    promoLabel: props.basicPromoLabel || undefined,
    cta: props.basicCta,
  };
  const guru = {
    ...props.guruCard,
    items: props.guruCard.items.slice(0, props.itemsCount),
    promoLabel: props.guruPromoLabel || undefined,
    cta: props.guruCta,
  };
  const cards = props.cardsCount === 1 ? [guru] : [basic, guru];

  return (
    <Box position='relative' w={props.w} h='100%'>
      <LimitsOverlay
        title={props.title}
        description={props.description}
        headingLevel={props.headingLevel}
        locale={props.locale}
        cards={cards}
      />
    </Box>
  );
}

const { trustLine: _trustLine, ...actionCardsDefaults } = defaults;

Demo.defaultProps = { ...actionCardsDefaults, ...actions, ...cards, ...cardActions, ...cardsOptions, ...layoutOptions };

export default Demo;
