import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import type { defaults } from './defaults';
import { actionCards } from '../../../__mocks__/cards';
import type { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';

type Args = typeof defaults &
  ReturnType<typeof actionCards.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs>;

function Demo(props: Args) {
  const cardsProps = actionCards.getProps(props) ?? [];

  return (
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      cards={cardsProps}
    />
  );
}

export default Demo;
