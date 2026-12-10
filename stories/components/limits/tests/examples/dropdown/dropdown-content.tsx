import type { NSLimits } from '@semcore/limits';
import { LimitsDropdownContent } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import Button from '@semcore/ui/button';
import Dropdown from '@semcore/ui/dropdown';
import React from 'react';

import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actionsOptionalSecondary as actions } from '../../../__mocks__/actions';
import { defaults } from '../../../__mocks__/defaults';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';
import { usageRequired as usage } from '../../../__mocks__/usage';

type UsageMeterProps = Extract<NSLimits.DropdownContent.Props['usage'], { feature: string }>;

type Props = ReturnType<typeof defaults.getArgs> &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof trustLine.getArgs> &
  ReturnType<typeof usage.getArgs> & {
    withListMeters: boolean;
    usageListCount: number;
    defaultVisible: boolean;
  };

const usageList: UsageMeterProps[] = [
  { feature: 'Title', value: 0, max: 1000 },
  { feature: 'Title', value: 732, max: 1000 },
  { feature: 'Title', value: 872, max: 1000, state: 'warning' },
  { feature: 'Title', value: 1000, max: 1000, state: 'warning' },
];

const Demo = (props: Props) => {
  const {
    withListMeters,
    usageListCount,
    defaultVisible,
  } = props;

  const defaultProps = defaults.getProps(props)!;
  const cta = actions.getProps(props);
  const trustLineProps = trustLine.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);
  const usageProps = usage.getProps(props);

  const usageValue = withListMeters ? usageList.slice(0, usageListCount) : usageProps;

  return (
    <Box p={3}>
      <Dropdown defaultVisible={defaultVisible}>
        <Dropdown.Trigger id='dropdown-basic' tag={Button}>
          About
        </Dropdown.Trigger>
        <Dropdown.Popper aria-labelledby='dropdown-basic'>
          <LimitsDropdownContent
            {...defaultProps}
            primaryCta={cta.primaryCta}
            secondaryCta={cta.secondaryCta}
            trustLine={trustLineProps}
            usage={usageValue}
            seamlessPurchase={seamlessPurchaseProps}
          />
        </Dropdown.Popper>
      </Dropdown>
    </Box>
  );
};

export const defaultProps: Props = {
  withListMeters: false,
  usageListCount: 4,
  defaultVisible: false,
  ...ArgsHelper.argsFor([defaults, actions, seamlessPurchase, trustLine, usage]),
};

Demo.defaultProps = defaultProps;

export default Demo;
