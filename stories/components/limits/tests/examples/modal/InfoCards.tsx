import { LimitsModal } from '@semcore/limits';
import React from 'react';

import type { additionalLink } from './defaults';
import { actions } from '../../../__mocks__/actions';
import { infoCards } from '../../../__mocks__/cards';
import { defaults } from '../../../__mocks__/defaults';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';

type ListArgs = typeof additionalLink &
  ReturnType<typeof defaults.getArgs> &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof infoCards.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof trustLine.getArgs>;

function Demo(props: ListArgs) {
  const defaultProps = defaults.getProps(props)!;
  const trustLineProps = trustLine.getProps(props);
  const infoCardsProps = infoCards.getProps(props) ?? [];
  const cta = actions.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);

  return (
    <LimitsModal
      visible={true}
      {...defaultProps}
      trustLine={trustLineProps}
      primaryCta={cta.primaryCta}
      secondaryCta={cta.secondaryCta}
      additionalLink={props.additionalLink}
      cards={infoCardsProps}
      seamlessPurchase={seamlessPurchaseProps}
    />
  );
}

export default Demo;
