import { SeamlessPurchaseNotice, LimitsProvider } from '@semcore/limits';
import type { LimitsProviderCtor } from '@semcore/limits-mf-provider';
import { LimitsMFProvider } from '@semcore/limits-mf-provider'; // Don't use this in your application. See below how to get this Constructor.
import React from 'react';

export default function Demo() {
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

  return (
    <LimitsProvider value={limitsMf}>
      <SeamlessPurchaseNotice name='Custom plan' price='$350' />
    </LimitsProvider>
  );
}
