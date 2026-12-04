import { Flex } from '@semcore/base-components';
import { createBaseComponent, type Intergalactic, Root } from '@semcore/core';
import React from 'react';

import type { NSLimitsTierCards } from './Cards.type';
import Item from './Item';

function ListRoot(
  props: Intergalactic.InternalTypings.InferComponentProps<NSLimitsTierCards.List.Component>,
  ref: React.Ref<HTMLUListElement>,
) {
  const SList = Root;
  const { items, ...listProps } = props;

  return (
    <SList render={Flex} tag='ul' direction='column' gap={2} m={0} p={0} {...listProps} ref={ref}>
      {items.map((item) => {
        return (
          <List.Item key={item.description} {...item} />
        );
      })}
    </SList>
  );
}

const List = createBaseComponent<NSLimitsTierCards.List.Component>(ListRoot);
List.Item = Item;

export default List;
