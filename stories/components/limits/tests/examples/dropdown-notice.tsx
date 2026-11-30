import { Box } from '@semcore/ui/base-components';
import Button from '@semcore/ui/button';
import DropdownMenu from '@semcore/ui/dropdown-menu';
import type { NSLimits } from '@semcore/ui/limits';
import { LimitsDropdownNotice } from '@semcore/ui/limits';
import Link from '@semcore/ui/link';
import Select from '@semcore/ui/select';
import React from 'react';

type Props = Pick<NSLimits.DropdownNotice.Props, 'title' | 'text' | 'locale'> & {
  container: 'dropdown-menu' | 'select';
  itemsCount: number;
  secondaryCta: 'none' | 'link' | 'button';
  showTrustLine: boolean;
  trustLineDescription: string;
};

const items = ['Save', 'Rename', 'Download', 'Delete', 'Duplicate', 'Move', 'Share', 'Export', 'Archive', 'Print', 'Pin', 'Restore'];

const Demo = (props: Props) => {
  const { title, text, locale, container, itemsCount, secondaryCta, showTrustLine, trustLineDescription } = props;

  const notice = (
    <LimitsDropdownNotice
      title={title || undefined}
      text={text}
      locale={locale}
      primaryCta={<Button use='primary'>Upgrade to {'{plan}'}</Button>}
      secondaryCta={secondaryCta === 'button'
        ? <Button use='secondary'>See plans</Button>
        : secondaryCta === 'link' ? <Link size={200} href='#'>See plans</Link> : undefined}
      trustLine={showTrustLine ? (trustLineDescription ? { description: trustLineDescription } : true) : undefined}
    />
  );
  const visibleItems = items.slice(0, itemsCount);

  if (container === 'select') {
    return (
      <Box p={3}>
        <Select placeholder='Select actions' multiselect>
          <Select.Trigger aria-label='Actions' />
          <Select.Popper aria-label='Actions'>
            <Select.List>
              {visibleItems.map((item) => (
                <Select.Option value={item} key={item}>
                  <Select.Option.Checkbox />
                  {item}
                </Select.Option>
              ))}
            </Select.List>
            {notice}
          </Select.Popper>
        </Select>
      </Box>
    );
  }

  return (
    <Box p={3}>
      <DropdownMenu>
        <DropdownMenu.Trigger tag={Button}>Actions</DropdownMenu.Trigger>
        <DropdownMenu.Popper aria-label='Actions'>
          <DropdownMenu.List>
            {visibleItems.map((item) => (
              <DropdownMenu.Item key={item}>{item}</DropdownMenu.Item>
            ))}
          </DropdownMenu.List>
          {notice}
        </DropdownMenu.Popper>
      </DropdownMenu>
    </Box>
  );
};

export const defaultProps: Props = {
  title: 'Title',
  text: 'Description, refer to the UX Copy page for the guidelines',
  locale: 'en',
  container: 'dropdown-menu',
  itemsCount: 4,
  secondaryCta: 'none',
  showTrustLine: false,
  trustLineDescription: '',
};

export default Demo;
