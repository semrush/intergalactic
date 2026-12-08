import { LimitsDropdownNotice } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import Button from '@semcore/ui/button';
import DropdownMenu from '@semcore/ui/dropdown-menu';
import Select from '@semcore/ui/select';
import React from 'react';

import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actions } from '../../../__mocks__/actions';
import { defaults } from '../../../__mocks__/defaults';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';
import { usage } from '../../../__mocks__/usage';

type Props = typeof defaults &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof trustLine.getArgs> & {
    container: 'dropdown-menu' | 'select';
    itemsCount: number;
  };

const items = ['Save', 'Rename', 'Download', 'Delete', 'Duplicate', 'Move', 'Share', 'Export', 'Archive', 'Print', 'Pin', 'Restore'];

const Demo = (props: Props) => {
  const { title, description, locale, container, itemsCount } = props;

  const cta = actions.getProps(props);
  const trustLineProps = trustLine.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);

  const notice = (
    <LimitsDropdownNotice
      title={title}
      description={description}
      locale={locale}
      primaryCta={cta.primaryCta}
      secondaryCta={cta.secondaryCta}
      trustLine={trustLineProps}
      seamlessPurchase={seamlessPurchaseProps}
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
  ...defaults,
  container: 'dropdown-menu',
  itemsCount: 4,
  ...ArgsHelper.argsFor([actions, seamlessPurchase, trustLine, usage]),
};

export default Demo;
