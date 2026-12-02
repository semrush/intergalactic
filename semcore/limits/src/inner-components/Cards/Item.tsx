import { Flex } from '@semcore/base-components';
import { createBaseComponent, type Intergalactic, Root } from '@semcore/core';
import CheckM from '@semcore/icon/Check/m';
import { Text } from '@semcore/typography';
import React from 'react';

import type { NSLimitCards } from './Cards.type';

function Item(
  props: Intergalactic.InternalTypings.InferComponentProps<NSLimitCards.Item.Component>,
  ref: React.Ref<HTMLLIElement>,
) {
  const { text, changes, count } = props;
  const SItem = Root;

  return (
    <SItem render={Flex} tag='li' gap={2} alignItems='baseline'>
      <CheckM aria-hidden='true' />
      <Text size={200}>
        {changes && (
          <>
            <del>{changes[0].toLocaleString()}</del>
            {' → '}
            <strong>{changes[1].toLocaleString()}</strong>
            {' '}
          </>
        )}
        {count !== undefined && (
          <>
            <strong>{count.toLocaleString()}</strong>
            {' '}
          </>
        )}
        {text}
      </Text>
    </SItem>
  );
}

export default createBaseComponent<NSLimitCards.Item.Component>(Item);
