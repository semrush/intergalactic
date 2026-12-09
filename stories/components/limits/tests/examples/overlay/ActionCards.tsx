import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actionCards } from '../../../__mocks__/cards';
import { defaults } from '../../../__mocks__/defaults';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';

type Args = ReturnType<typeof defaults.getArgs> &
  ReturnType<typeof actionCards.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs>;

export const defaultActionCardsProps: Args = ArgsHelper.argsFor([defaults, actionCards, seamlessPurchase]);

function Demo(props: Args) {
  const defaultProps = defaults.getProps(props)!;
  const cardsProps = actionCards.getProps(props) ?? [];

  return (
    <LimitsOverlay
      {...defaultProps}
      cards={cardsProps}
    />
  );
}

Demo.defaultProps = defaultActionCardsProps;

export default Demo;
