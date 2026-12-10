import { LimitsModal } from '@semcore/limits';
import Button from '@semcore/ui/button';
import React from 'react';

import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actions } from '../../../__mocks__/actions';
import { additionalLink } from '../../../__mocks__/additionalLink';
import { infoCards } from '../../../__mocks__/cards';
import { defaults } from '../../../__mocks__/defaults';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';

type ListArgs = ReturnType<typeof additionalLink.getArgs> &
  ReturnType<typeof defaults.getArgs> &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof infoCards.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof trustLine.getArgs>;

export const defaultInfoCardsProps: ListArgs = ArgsHelper.argsFor([defaults, additionalLink, actions, infoCards, trustLine, seamlessPurchase]);

function Demo(props: ListArgs) {
  const [visible, setVisible] = React.useState(true);
  const defaultProps = defaults.getProps(props)!;
  const trustLineProps = trustLine.getProps(props);
  const infoCardsProps = infoCards.getProps(props) ?? [];
  const cta = actions.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);

  return (
    <>
      <Button onClick={() => setVisible(true)}>Open modal</Button>
      <LimitsModal
        visible={visible}
        onClose={() => setVisible(false)}
        {...defaultProps}
        trustLine={trustLineProps}
        primaryCta={cta.primaryCta}
        secondaryCta={cta.secondaryCta}
        additionalLink={additionalLink.getProps(props)}
        cards={infoCardsProps}
        seamlessPurchase={seamlessPurchaseProps}
      />
    </>
  );
}

Demo.defaultProps = defaultInfoCardsProps;

export default Demo;
