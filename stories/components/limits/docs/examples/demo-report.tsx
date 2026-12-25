import { LimitsDemoReportNotice } from '@semcore/limits';
import Input from '@semcore/ui/input';
import React from 'react';
import { fn } from 'storybook/test';

const openReport = fn();
const goBack = fn();

export default function Demo() {
  const [domain, setDomain] = React.useState('');

  return (
    <LimitsDemoReportNotice
      title='You are viewing a demo report'
      description='Enter your domain to see your own data.'
      backLabel='Back to reports'
      onBack={goBack}
      beforeActions={(
        <Input w={300}>
          <Input.Value placeholder='Enter domain' aria-label='Domain' value={domain} onChange={setDomain} />
        </Input>
      )}
      primaryCta={{ text: 'View report', disabled: !domain.trim(), action: () => openReport(domain) }}
    />
  );
}
