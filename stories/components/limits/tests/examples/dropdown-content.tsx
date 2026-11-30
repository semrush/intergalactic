import { Box } from '@semcore/ui/base-components';
import Button from '@semcore/ui/button';
import Dropdown from '@semcore/ui/dropdown';
import type { NSLimits } from '@semcore/ui/limits';
import { LimitsDropdownContent } from '@semcore/ui/limits';
import Link from '@semcore/ui/link';
import React from 'react';

type UsageMeterProps = Extract<NSLimits.DropdownContent.Props['usage'], { feature: string }>;

type Props = Pick<NSLimits.DropdownContent.Props, 'title' | 'text' | 'locale'> & {
  secondaryCta: 'none' | 'link' | 'button';
  showTrustLine: boolean;
  trustLineDescription: string;
  usageVariant: 'none' | 'header' | 'list';
  withMeterIndicator: boolean;
  usageFeature: string;
  usageValue: number;
  usageMax: number;
  usageState: UsageMeterProps['state'];
  usageListCount: number;
  defaultVisible: boolean;
  w?: number;
};

const usageList: UsageMeterProps[] = [
  { feature: 'Title', value: 0, max: 1000 },
  { feature: 'Title', value: 732, max: 1000 },
  { feature: 'Title', value: 872, max: 1000, state: 'warning' },
  { feature: 'Title', value: 1000, max: 1000, state: 'warning' },
];

const Demo = (props: Props) => {
  const {
    title,
    text,
    locale,
    secondaryCta,
    showTrustLine,
    trustLineDescription,
    usageVariant,
    withMeterIndicator,
    usageFeature,
    usageValue,
    usageMax,
    usageState,
    usageListCount,
    defaultVisible,
    w,
  } = props;

  const usage = usageVariant === 'header'
    ? { value: usageValue, max: usageMax, feature: usageFeature, state: usageState, withMeterIndicator }
    : usageVariant === 'list'
      ? usageList.slice(0, usageListCount).map((item) => ({ ...item, withMeterIndicator }))
      : undefined;

  return (
    <Box p={3}>
      <Dropdown defaultVisible={defaultVisible}>
        <Dropdown.Trigger id='dropdown-basic' tag={Button}>
          About
        </Dropdown.Trigger>
        <Dropdown.Popper aria-labelledby='dropdown-basic' w={w}>
          <LimitsDropdownContent
            title={title}
            text={text}
            locale={locale}
            primaryCta={<Button use='primary'>Start 7-day free trial</Button>}
            secondaryCta={secondaryCta === 'button'
              ? <Button use='secondary'>See plans</Button>
              : secondaryCta === 'link' ? <Link size={200} href='#'>See plans</Link> : undefined}
            trustLine={showTrustLine ? (trustLineDescription ? { description: trustLineDescription } : true) : undefined}
            usage={usage}
          />
        </Dropdown.Popper>
      </Dropdown>
    </Box>
  );
};

export const defaultProps: Props = {
  title: 'Title',
  text: 'Description, refer to the UX Copy page for the guidelines',
  locale: 'en',
  secondaryCta: 'link',
  showTrustLine: true,
  trustLineDescription: '',
  usageVariant: 'header',
  withMeterIndicator: true,
  usageFeature: '[Feature]',
  usageValue: 100,
  usageMax: 100,
  usageState: 'warning',
  usageListCount: 4,
  defaultVisible: false,
  w: undefined,
};

export default Demo;
