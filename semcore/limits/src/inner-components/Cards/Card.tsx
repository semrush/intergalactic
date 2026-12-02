import { Flex } from '@semcore/base-components';
import Button from '@semcore/button';
import { createBaseComponent, type Intergalactic, sstyled } from '@semcore/core';
import { Text } from '@semcore/typography';
import React from 'react';

import styles from './card.shadow.css';
import type { NSLimitCards } from './Cards.type';
import List from './List';

function CardRoot(
  props: NSLimitCards.Card.Props,
  ref: React.Ref<HTMLDivElement>,
) {
  const { theme, title, price, cta, items, includeSPN } = props;
  const SCard = Flex;
  const use = theme === 'accent' ? 'primary' : 'secondary';

  return sstyled(styles)(
    <SCard direction='column' gap={3} p={3} {...props} ref={ref} sh:accent={theme === 'accent'}>
      <Flex alignItems='baseline' gap={2} flexWrap>
        <Text size={300} semibold use='primary'>{title}</Text>
        <Text size={200} use='secondary'>{price}</Text>
      </Flex>
      <Card.List items={items} />

      {cta && (
        cta.href !== undefined
          ? <Button tag='a' href={cta.href} use={use}>{cta.text}</Button>
          : <Button onClick={cta.action} use={use}>{cta.text}</Button>
      )}

      <Flex direction='column' alignItems='flex-start' gap={3} mt='auto' pt={2}>
        {includeSPN && (
          <div>spn text</div>
        )}
      </Flex>
    </SCard>,
  );
}

const Card = createBaseComponent<NSLimitCards.Card.Component>(CardRoot);
Card.List = List;

export default Card;
