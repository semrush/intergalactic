import { Flex } from '@semcore/base-components';
import { createBaseComponent, type Intergalactic, Root, sstyled } from '@semcore/core';
import CheckM from '@semcore/icon/Check/m';
import { Text } from '@semcore/typography';
import React from 'react';

import styles from './card.shadow.css';
import type { NSLimitsTierCards } from './Cards.type';

function Item(
  props: Intergalactic.InternalTypings.InferComponentProps<NSLimitsTierCards.Item.Component>,
  ref: React.Ref<HTMLLIElement>,
) {
  const { description, changes, count } = props;
  const SItem = Root;

  return sstyled(styles)(
    <SItem render={Flex} tag='li'>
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
        {description}
      </Text>
    </SItem>,
  );
}

export default createBaseComponent<NSLimitsTierCards.Item.Component>(Item);
