import { LimitsModal } from '@semcore/limits';
import React from 'react';

import type { additionalLink, defaults } from './defaults';
import { actions } from '../../../__mocks__/actions';
import { infoCards } from '../../../__mocks__/cards';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';

type ListArgs = typeof defaults & typeof additionalLink &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof infoCards.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof trustLine.getArgs>;

function Demo(props: ListArgs) {
  const trustLineProps = trustLine.getProps(props);
  const infoCardsProps = infoCards.getProps(props) ?? [];
  const cta = actions.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);

  return (
    <LimitsModal
      visible={true}
      title={props.title}
      description={props.description}
      locale={props.locale}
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
