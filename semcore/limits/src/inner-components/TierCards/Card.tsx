import { Flex } from '@semcore/base-components';
import Button from '@semcore/button';
import { createComponent, Root, sstyled, Component } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import { Text } from '@semcore/typography';
import React from 'react';

import styles from './card.shadow.css';
import type { NSLimitsTierCards } from './Cards.type';
import List from './List';

class CardRoot extends Component<
  NSLimitsTierCards.Card.Props,
  typeof CardRoot.enhance

> {
  static style = styles;
  static displayName = 'Limits.TierCard';
  static enhance = [uniqueIDEnhancement('limits-tier-card')] as const;

  render() {
    const { theme, title, price, cta, items, includeSPN, promoLabel, uid, headingLevel = 4 } = this.asProps;
    const SCard = Root;
    const SPromoLabel = Text;
    const STierPrice = Flex;
    const use = theme === 'accent' ? 'primary' : 'secondary';
    const nameId = `igc-${uid}-name`;

    const priceValue = typeof price === 'string' ? price : price.value;
    const period = typeof price !== 'string' ? price.period : undefined;

    return sstyled(styles)(
      <SCard
        render={Flex}
        direction='column'
        gap={4}
        p={4}
        accent={theme === 'accent'}
        role='group'
        aria-labelledby={nameId}
        w={270}
      >
        {promoLabel && (<SPromoLabel size={100} medium>{promoLabel}</SPromoLabel>)}
        <Flex alignItems='baseline' gap={2} flexWrap>
          <Text size={300} semibold use='primary' tag={`h${headingLevel}`} id={nameId}>{title}</Text>
          <Text size={300} use='secondary' tag='div'>
            <STierPrice>
              {priceValue}
              {period && <Text size={100}>/{period}</Text>}
            </STierPrice>
          </Text>
        </Flex>
        <Card.List items={items} />

        {cta && (
          cta.href !== undefined
            ? <Button tag='a' href={cta.href} use={use}>{cta.text}</Button>
            : <Button onClick={cta.action} use={use}>{cta.text}</Button>
        )}

        {includeSPN && (
          <Flex direction='column' alignItems='flex-start' gap={3} mt='auto' pt={2}>
            <div>spn text</div>
          </Flex>
        )}
      </SCard>,
    );
  }
}

const Card = createComponent<NSLimitsTierCards.Card.Component, typeof CardRoot>(CardRoot, {
  List,
});

export default Card;
