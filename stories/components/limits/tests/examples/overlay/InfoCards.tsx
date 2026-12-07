import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import type { defaults } from './defaults';
import { actions } from '../../../__mocks__/actions';
import { infoCards } from '../../../__mocks__/cards';
import { trustLine } from '../../../__mocks__/trustLine';

type Args = typeof defaults & ReturnType<typeof actions.getArgs> & ReturnType<typeof infoCards.getArgs> & ReturnType<typeof trustLine.getArgs>;

function Demo(props: Args) {
  const trustLineProps = trustLine.getProps(props);
  const cardsProps = infoCards.getProps(props) ?? [];
  const cta = actions.getProps(props);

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
    />
  );
}

export default Demo;
