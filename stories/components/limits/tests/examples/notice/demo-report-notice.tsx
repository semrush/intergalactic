import type { NSLimits } from '@semcore/limits';
import { SeamlessPurchaseNotice, LimitsDemoReportNotice } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import Input from '@semcore/ui/input';
import React from 'react';

import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actions } from '../../../__mocks__/actions';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';

type Args = Pick<NSLimits.DemoReportNotice.Props, 'title' | 'description' | 'backLabel' | 'locale'> &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof trustLine.getArgs> & {
    showBeforeActions: boolean;
  };

const Demo = (props: Args) => {
  const {
    title,
    description,
    backLabel,
    locale,
    showBeforeActions,
  } = props;

  const cta = actions.getProps(props);
  const trustLineProps = trustLine.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <Box p={3}>
      <LimitsDemoReportNotice
        title={title}
        description={description}
        backLabel={backLabel || undefined}
        locale={locale}
        primaryCta={cta.primaryCta}
        secondaryCta={cta.secondaryCta}
        trustLine={trustLineProps}
        beforeActions={showBeforeActions
          ? (
              <Input w={300}>
                <Input.Value placeholder='Enter domain' aria-label='Domain' />
              </Input>
            )
          : undefined}
        onBack={console.log}
        seamlessPurchase={seamlessPurchaseProps}
      />

      <SeamlessPurchaseNotice.ResultModal
        state='error'
        ctaAction={() => setIsVisible(false)}
        supportLink='#'
        visible={isVisible}
        onClose={() => setIsVisible(false)}
      />
    </Box>
  );
};

export const defaultProps: Args = {
  title: 'You are viewing a live demo',
  description: 'Description, refer to the UX Copy page for the guidelines',
  backLabel: '',
  locale: 'en',
  showBeforeActions: false,
  ...ArgsHelper.argsFor([actions, trustLine, seamlessPurchase]),
};

export default Demo;
