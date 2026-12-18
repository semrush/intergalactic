import { createBaseComponent, type Intergalactic, Root } from '@semcore/core';
import { List as TypographyList } from '@semcore/typography';
import React from 'react';

import type { NSLimitsTierCards } from './Cards.type';
import Item from './Item';

function ListRoot(props: Intergalactic.InternalTypings.InferComponentProps<NSLimitsTierCards.List.Component>, ref: React.Ref<any>) {
  const SList = Root;
  const { items } = props;

  return (
    <SList render={TypographyList}>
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
