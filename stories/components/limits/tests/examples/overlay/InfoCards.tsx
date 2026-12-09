import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actions } from '../../../__mocks__/actions';
import { infoCards } from '../../../__mocks__/cards';
import { defaults } from '../../../__mocks__/defaults';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';

type Args = ReturnType<typeof defaults.getArgs> &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof infoCards.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof trustLine.getArgs>;

export const defaultInfoCardsProps: Args = ArgsHelper.argsFor([defaults, infoCards, actions, trustLine, seamlessPurchase]);

function Demo(props: Args) {
  const defaultProps = defaults.getProps(props)!;
  const trustLineProps = trustLine.getProps(props);
  const cardsProps = infoCards.getProps(props) ?? [];
  const cta = actions.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);

  return (
    <LimitsOverlay
      {...defaultProps}
      trustLine={trustLineProps}
      cards={cardsProps}
      primaryCta={cta.primaryCta}
      secondaryCta={cta.secondaryCta}
      seamlessPurchase={seamlessPurchaseProps}
    />
  );
}

Demo.defaultProps = defaultInfoCardsProps;

export default Demo;
