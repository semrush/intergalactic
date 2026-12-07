import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import { defaults } from './defaults';
import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actionCards } from '../../../__mocks__/cards';

type Args = typeof defaults & ReturnType<typeof actionCards.getArgs>;

export const defaultActionCardsProps: Args = { ...defaults, ...ArgsHelper.argsFor([actionCards]) };

function Demo(args: Partial<Args>) {
  const props: Args = { ...defaultActionCardsProps, ...args };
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
