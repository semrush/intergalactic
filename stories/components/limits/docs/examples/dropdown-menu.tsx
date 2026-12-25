import { LimitsDropdownNotice } from '@semcore/limits';
import Button from '@semcore/ui/button';
import DropdownMenu from '@semcore/ui/dropdown-menu';
import React from 'react';

const columns = ['Domain', 'Traffic', 'Keywords'];

export default function Demo() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger tag={Button}>Manage columns</DropdownMenu.Trigger>
      <DropdownMenu.Popper aria-label='Manage columns'>
        <DropdownMenu.List>
          {columns.map((column) => (
            <DropdownMenu.Item key={column}>{column}</DropdownMenu.Item>
          ))}
        </DropdownMenu.List>
        <LimitsDropdownNotice
          title='More columns on Guru'
          description='Add traffic cost and paid keywords to your table.'
          primaryCta={{ text: 'Upgrade to Guru', action: () => {} }}
          secondaryCta={{ text: 'Compare plans', href: '#', viewType: 'link' }}
        />
      </DropdownMenu.Popper>
    </DropdownMenu>
  );
}
