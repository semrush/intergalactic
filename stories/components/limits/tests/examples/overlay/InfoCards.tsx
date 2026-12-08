import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import { defaults } from './defaults';
import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actions } from '../../../__mocks__/actions';
import { infoCards } from '../../../__mocks__/cards';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';

type Args = typeof defaults &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof infoCards.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof trustLine.getArgs>;

export const defaultInfoCardsProps: Args = { ...defaults, ...ArgsHelper.argsFor([infoCards, actions, trustLine, seamlessPurchase]) };

function Demo(args: Args) {
  const props: Args = { ...defaultInfoCardsProps, ...args };
  const trustLineProps = trustLine.getProps(props);
  const cardsProps = infoCards.getProps(props) ?? [];
  const cta = actions.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);

  return (
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      trustLine={trustLineProps}
      cards={cardsProps}
      primaryCta={cta.primaryCta}
      secondaryCta={cta.secondaryCta}
      seamlessPurchase={seamlessPurchaseProps}
    />
  );
}

export default Demo;
