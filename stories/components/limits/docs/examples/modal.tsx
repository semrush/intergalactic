import FileExportM from '@semcore/icon/FileExport/m';
import { LimitsModal } from '@semcore/limits';
import Button from '@semcore/ui/button';
import React from 'react';

import { defaults } from '../../__mocks__/features';

export default function Demo() {
  const [visible, setVisible] = React.useState(false);
  const close = () => setVisible(false);

  return (
    <>
      <Button addonLeft={FileExportM} aria-label='Export' onClick={() => setVisible(true)}>Export</Button>
      <LimitsModal
        visible={visible}
        onClose={close}
        title='Export is unavailable on your plan'
        description='Upgrade to Guru to export your reports and get higher limits.'
        features={[{ description: 'PDF and CSV exports' }, ...defaults.features.slice(0, 3)]}
        usage={{ min: 0, max: 10, value: 10, feature: 'Requests today', state: 'warning' }}
        primaryCta={{ text: 'Upgrade to Guru', action: () => {} }}
        secondaryCta={{ text: 'Maybe later', action: close }}
        additionalLink={{ text: 'Manage your subscription', href: '#' }}
      />
    </>
  );
}
