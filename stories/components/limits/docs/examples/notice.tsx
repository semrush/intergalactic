import { LimitsNotice, SeamlessPurchaseNotice } from '@semcore/limits';
import React from 'react';

import { usage } from '../../__mocks__/usage';

const reports = usage.getProps({ ...usage.getArgs(), usage__show: true, usage_feature: 'Reports' })!;

export default function Demo() {
  const [visible, setVisible] = React.useState(false);
  const [closed, setClosed] = React.useState(false);
  const close = () => setVisible(false);

  if (closed) return <></>;

  return (
    <>
      <LimitsNotice
        title={`${reports.value} of ${reports.max} reports used`}
        description='Upgrade to Guru to run more reports.'
        usage={reports}
        trustLine
        closable
        onClose={() => setClosed(true)}
        primaryCta={{ text: 'Upgrade to Guru', action: () => setVisible(true) }}
        secondaryCta={{ text: 'Compare plans', href: '#' }}
        seamlessPurchase={{ name: 'Guru', price: '$200' }}
      />
      <SeamlessPurchaseNotice.ResultModal
        visible={visible}
        state='success'
        title='You upgraded to Guru'
        description='You can run more reports now.'
        onClose={close}
        ctaAction={close}
      />
    </>
  );
}
