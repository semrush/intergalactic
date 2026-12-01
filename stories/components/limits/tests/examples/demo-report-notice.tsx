import type { NSLimits } from '@semcore/limits';
import { SeamlessPurchaseNotice, LimitsDemoReportNotice } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import Button from '@semcore/ui/button';
import Input from '@semcore/ui/input';
import Link from '@semcore/ui/link';
import React from 'react';

import type { PrefixedLimitType } from '../limits.types';

type Props = Pick<NSLimits.DemoReportNotice.Props, 'title' | 'text' | 'backLabel' | 'locale'> & Omit<PrefixedLimitType<NSLimits.SeamlessPurchaseNotice.Props, 'spn'>, 'spnHideTitle' | 'spnState'> & {
  spnState: 'none' | NonNullable<NSLimits.SeamlessPurchaseNotice.Props['state']>;
  spnHidePriceTitle?: NSLimits.SeamlessPurchaseNotice.Props['hideTitle'];
  secondaryCta: 'none' | 'link' | 'button';
  showTrustLine: boolean;
  trustLineDescription: string;
  showBeforeActions: boolean;
  w?: number;
};

const Demo = (props: Props) => {
  const {
    title,
    text,
    backLabel,
    locale,
    secondaryCta,
    showTrustLine,
    trustLineDescription,
    showBeforeActions,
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
        <LimitsDemoReportNotice
          title={title}
          text={text}
          backLabel={backLabel || undefined}
          locale={locale}
          primaryCta={<Button use='primary' onClick={() => setIsVisible(true)}>Start free 7-day trial</Button>}
          secondaryCta={secondaryCta === 'button'
            ? <Button use='secondary'>View demo</Button>
            : secondaryCta === 'link' ? <Link>See plans</Link> : undefined}
          trustLine={showTrustLine ? (trustLineDescription ? { description: trustLineDescription } : true) : undefined}
          beforeActions={showBeforeActions
            ? (
                <Input w={300}>
                  <Input.Value placeholder='Enter domain' aria-label='Domain' />
                </Input>
              )
            : undefined}
          onBack={console.log}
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
          state='error'
          ctaAction={() => setIsVisible(false)}
          supportLink='#'
          visible={isVisible}
          onClose={() => setIsVisible(false)}
        />
      </Box>
    </Box>
  );
};

export const defaultProps: Props = {
  title: 'You are viewing a live demo',
  text: 'Description, refer to the UX Copy page for the guidelines',
  backLabel: '',
  locale: 'en',
  secondaryCta: 'none',
  showTrustLine: false,
  trustLineDescription: '',
  showBeforeActions: false,
  w: undefined,
  spnPrice: '100$',
  spnName: 'SuperApp',
  spnState: 'none',
};

export default Demo;
