import { LimitsOverlay, SeamlessPurchaseNotice } from '@semcore/limits';
import React from 'react';

import { actionCards } from '../../__mocks__/cards';
import { seamlessPurchase } from '../../__mocks__/seamlessPurchase';

export default function Demo() {
  const [visible, setVisible] = React.useState(false);
  const close = () => setVisible(false);
  const cards = actionCards.getProps({
    ...actionCards.getArgs(),
    ...seamlessPurchase.getArgs(),
    cards_primaryCtaText: 'Get Guru',
    cards_guruPromoLabel: 'Recommended',
    spn__show: true,
    spn_name: 'Guru',
    spn_price: '$200',
  });

  cards[1].cta.action = () => setVisible(true);

  return (
    <>
      <LimitsOverlay title='Choose a plan' description='Compare monthly limits.' cards={cards} />
      <SeamlessPurchaseNotice.ResultModal
        visible={visible}
        state='error'
        onClose={close}
        ctaAction={close}
      />
    </>
  );
}
