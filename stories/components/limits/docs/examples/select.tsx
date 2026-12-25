import { LimitsDropdownNotice } from '@semcore/limits';
import Select from '@semcore/ui/select';
import React from 'react';

const domains = ['example.com', 'example.org'];

export default function Demo() {
  return (
    <Select placeholder='Select domains' multiselect>
      <Select.Trigger aria-label='Domains' />
      <Select.Popper aria-label='Domains'>
        <Select.List>
          {domains.map((domain) => (
            <Select.Option key={domain} value={domain}>
              <Select.Option.Checkbox />
              {domain}
            </Select.Option>
          ))}
        </Select.List>
        <LimitsDropdownNotice
          title='Compare up to 5 domains on Guru'
          description='Your current plan includes 2 domains.'
          primaryCta={{ text: 'Upgrade to Guru', action: () => {} }}
        />
      </Select.Popper>
    </Select>
  );
}
