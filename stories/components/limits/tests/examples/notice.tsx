import type { NSLimits } from '@semcore/limits';
import { SeamlessPurchaseNotice, LimitsNotice } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import Button from '@semcore/ui/button';
import Link from '@semcore/ui/link';
import React from 'react';

import type { PrefixedLimitType } from '../limits.types';

type UsageProps = NonNullable<NSLimits.Notice.Props['usage']>;

type Props = Pick<NSLimits.Notice.Props, 'title' | 'text' | 'theme' | 'closable' | 'locale'> & Omit<PrefixedLimitType<NSLimits.SeamlessPurchaseNotice.Props, 'spn'>, 'spnHideTitle' | 'spnState'> & {
  spnState: 'none' | NonNullable<NSLimits.SeamlessPurchaseNotice.Props['state']>;
  spnHidePriceTitle?: NSLimits.SeamlessPurchaseNotice.Props['hideTitle'];
  secondaryCta: 'none' | 'link' | 'button';
  showTrustLine: boolean;
  trustLineDescription: string;
  showUsage: boolean;
  usageMin?: number;
  usageMax?: number;
  usageValue: number;
  usageFeature: string;
  usageState: UsageProps['state'];
  usageTheme?: UsageProps['theme'];
  usageLocale?: string;
  w?: number;
};

const Demo = (props: Props) => {
  const {
    title,
    text,
    theme,
    closable,
    locale,
    secondaryCta,
    showTrustLine,
    trustLineDescription,
    showUsage,
    usageMin,
    usageMax,
    usageValue,
    usageFeature,
    usageState,
    usageTheme,
    usageLocale,
    w,
    spnPrice,
    spnName,
    spnHidePriceTitle,
    spnHideDescriptionTooltip,
    spnState,
    spnProcessingDescription,
  } = props;

  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <Box p={3}>
      <Box w={w}>
        <LimitsNotice
          title={title}
          text={text}
          theme={theme}
          locale={locale}
          primaryCta={<Button use='primary' onClick={() => setIsVisible(true)}>Start free 7-day trial</Button>}
          secondaryCta={secondaryCta === 'button'
            ? <Button use='secondary'>View demo</Button>
            : secondaryCta === 'link' ? <Link>See plans</Link> : undefined}
          trustLine={showTrustLine ? (trustLineDescription ? { description: trustLineDescription } : true) : undefined}
          usage={showUsage
            ? {
                min: usageMin,
                max: usageMax,
                value: usageValue,
                feature: usageFeature,
                state: usageState,
                theme: usageTheme,
                ...(usageLocale && { locale: usageLocale }),
              }
            : undefined}
          closable={closable}
          onClose={console.log}
          purchase={spnState === 'default' || spnState === 'processing'
            ? {
                price: spnPrice,
                name: spnName,
                hideTitle: spnHidePriceTitle,
                hideDescriptionTooltip: spnHideDescriptionTooltip,
                state: spnState,
                processingDescription: spnProcessingDescription,
              }
            : undefined}
        />

        <SeamlessPurchaseNotice.ResultModal
          state='success'
          title='Some Title'
          description='Some Description'
          ctaAction={() => setIsVisible(false)}
          visible={isVisible}
          onClose={() => setIsVisible(false)}
        />
      </Box>
    </Box>
  );
};

export const defaultProps: Props = {
  title: 'Title',
  text: 'Description, refer to the UX Copy page for the guidelines',
  theme: 'default',
  closable: true,
  locale: 'en',
  secondaryCta: 'link',
  showTrustLine: true,
  trustLineDescription: 'Test description',
  showUsage: true,
  usageMin: undefined,
  usageMax: undefined,
  usageValue: 75,
  usageFeature: 'Audit',
  usageState: 'warning',
  usageTheme: undefined,
  usageLocale: undefined,
  w: undefined,
  spnPrice: '100$',
  spnName: 'SuperApp',
  spnState: 'none',
};

export default Demo;
