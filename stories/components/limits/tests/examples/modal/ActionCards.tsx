import { LimitsModal } from '@semcore/limits';
import Button from '@semcore/ui/button';
import React from 'react';

import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actionCards } from '../../../__mocks__/cards';
import { defaults } from '../../../__mocks__/defaults';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';

type ListArgs = ReturnType<typeof defaults.getArgs> &
  ReturnType<typeof actionCards.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs>;

export const defaultActionCardsProps: ListArgs = ArgsHelper.argsFor([defaults, actionCards, seamlessPurchase]);

function Demo(props: ListArgs) {
  const [visible, setVisible] = React.useState(true);
  const defaultProps = defaults.getProps(props)!;
  const actionCardsProps = actionCards.getProps(props) ?? [];

  return (
    <>
      <Button onClick={() => setVisible(true)}>Open modal</Button>
      <LimitsModal
        visible={visible}
        onClose={() => setVisible(false)}
        {...defaultProps}
        cards={actionCardsProps}
      />
    </>
  );
}

Demo.defaultProps = defaultActionCardsProps;

export default Demo;
