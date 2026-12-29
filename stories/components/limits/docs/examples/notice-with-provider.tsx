import { LimitsNotice, LimitsProvider, SeamlessPurchaseNotice } from '@semcore/limits';
import type { LimitsProviderCtor } from '@semcore/limits-mf-provider';
import { LimitsMFProvider } from '@semcore/limits-mf-provider'; // Don't use this in your application. See below how to get this Constructor.
import React from 'react';

import { usage } from '../../__mocks__/usage';

const reports = usage.getProps({ ...usage.getArgs(), usage__show: true, usage_feature: 'Reports' })!;

export default function Demo() {
  const [visible, setVisible] = React.useState(false);
  const [closed, setClosed] = React.useState(false);
  const close = () => setVisible(false);

  const [limitsMf, setLimitsMf] = React.useState<undefined | LimitsProviderCtor<React.ReactNode>>(undefined);

  React.useEffect(() => {
    /** In your application you should get the LimitsMFProvider ctor from sm2.getModule api */
    // window.sm2.getModule('LimitsProvider').then((result) => {
    //   setLimitsMf(() => result.LimitsMfProvider);
    // });

    /** Don't use this in your application. Provider-waiting emulator */
    setTimeout(() => {
      setLimitsMf(() => LimitsMFProvider);
    }, 500);
  });

  if (closed) return <></>;

  return (
    <LimitsProvider value={limitsMf}>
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
    </LimitsProvider>
  );
}
