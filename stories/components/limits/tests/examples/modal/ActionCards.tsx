import { LimitsModal } from '@semcore/limits';
import React from 'react';

import type { additionalLink, defaults } from './defaults';
import { actionCards } from '../../../__mocks__/cards';
import type { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';

type ListArgs = typeof defaults & typeof additionalLink & ReturnType<typeof actionCards.getArgs> & ReturnType<typeof seamlessPurchase.getArgs>;

function Demo(props: ListArgs) {
  const actionCardsProps = actionCards.getProps(props) ?? [];

  return (
    <LimitsModal
      visible={true}
      title={props.title}
      description={props.description}
      locale={props.locale}
      cards={actionCardsProps}
    />
  );
}

export default Demo;
