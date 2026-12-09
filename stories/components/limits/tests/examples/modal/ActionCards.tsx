import { LimitsModal } from '@semcore/limits';
import React from 'react';

import type { additionalLink } from './defaults';
import { actionCards } from '../../../__mocks__/cards';
import { defaults } from '../../../__mocks__/defaults';
import type { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';

type ListArgs = typeof additionalLink &
  ReturnType<typeof defaults.getArgs> &
  ReturnType<typeof actionCards.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs>;

function Demo(props: ListArgs) {
  const defaultProps = defaults.getProps(props)!;
  const actionCardsProps = actionCards.getProps(props) ?? [];

  return (
    <LimitsModal
      visible={true}
      {...defaultProps}
      cards={actionCardsProps}
    />
  );
}

export default Demo;
