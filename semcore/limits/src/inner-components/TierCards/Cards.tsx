import { Box } from '@semcore/base-components';
import { createComponent, Root, sstyled, Component } from '@semcore/core';
import React from 'react';

import Card from './Card';
import styles from './card.shadow.css';
import type { NSLimitsTierCards } from './Cards.type';

class CardsRoot extends Component<NSLimitsTierCards.Cards.Props> {
  static style = styles;
  static displayName = 'Limits.TierCards';

  render() {
    const { cards, headingLevel } = this.asProps;
    const SCardContainer = Box;

    return sstyled(styles)(
      <SCardContainer>
        {cards.map((card) => {
          return (<Card key={card.title} {...card} headingLevel={headingLevel} />);
        })}
      </SCardContainer>,
    );
  }
}

const Cards = createComponent<NSLimitsTierCards.Cards.Component, typeof CardsRoot>(CardsRoot);

export default Cards;
