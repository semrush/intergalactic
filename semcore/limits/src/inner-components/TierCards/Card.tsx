import { Flex } from '@semcore/base-components';
import { createComponent, Root, sstyled, Component } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import type { ILimitsMFProvider } from '@semcore/limits-mf-provider';
import { Text } from '@semcore/typography';
import React from 'react';

import styles from './card.shadow.css';
import type { NSLimitsTierCards } from './Cards.type';
import List from './List';
import { Context } from '../../components/Context/Context';
import SeamlessPurchaseNotice from '../../components/SeamlessPurchaseNotice/SeamlessPurchaseNotice';
import Action from '../Actions/Action';

class CardRoot extends Component<
  NSLimitsTierCards.Card.Props,
  typeof CardRoot.enhance,
  {},
  {},
  {},
  {},
  ILimitsMFProvider | undefined
> {
  static style = styles;
  static displayName = 'Limits.TierCard';
  static enhance = [uniqueIDEnhancement('limits-tier-card')] as const;
  static contextType = Context;

  render() {
    const { theme, title, price, cta, items, seamlessPurchase, promoLabel, uid, headingLevel = 4 } = this.asProps;
    const SCard = Root;
    const SPromoLabel = Text;
    const STierPrice = Flex;
    const use = theme === 'accent' ? 'primary' : 'secondary';
    const nameId = `igc-${uid}-name`;

    const priceValue = typeof price === 'string' ? price : price.value;
    const period = typeof price !== 'string' ? price.period : undefined;
    const limitsProvider = this.context;
    const disabled = cta?.disabled || Boolean(seamlessPurchase) && limitsProvider === undefined;

    return sstyled(styles)(
      <SCard
        render={Flex}
        accent={theme === 'accent'}
        role='group'
        aria-labelledby={nameId}
        __excludeProps={['title']}
      >
        {promoLabel && (<SPromoLabel size={100} medium>{promoLabel}</SPromoLabel>)}
        <Flex alignItems='baseline' gap={2} flexWrap>
          <Text size={350} semibold use='primary' tag={`h${headingLevel}`} id={nameId}>{title}</Text>
          <Text size={350} tag='div'>
            <STierPrice>
              <Text semibold use='primary'>{priceValue}</Text>
              {period && <Text size={100} use='secondary'>/{period}</Text>}
            </STierPrice>
          </Text>
        </Flex>
        <Card.List items={items} />

        {cta && (<Action {...cta} use={use} size='l' mt='auto' disabled={disabled} />)}

        {seamlessPurchase && (<SeamlessPurchaseNotice {...seamlessPurchase} theme={theme === 'accent' ? 'mint' : 'default'} />)}
      </SCard>,
    );
  }
}

const Card = createComponent<NSLimitsTierCards.Card.Component, typeof CardRoot>(CardRoot, {
  List,
});

export default Card;
