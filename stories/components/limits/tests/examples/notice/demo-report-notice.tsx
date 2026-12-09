import type { NSLimits } from '@semcore/limits';
import { SeamlessPurchaseNotice, LimitsDemoReportNotice } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import Input from '@semcore/ui/input';
import React from 'react';

import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actionsOptionalSecondary as actions } from '../../../__mocks__/actions';
import { defaults } from '../../../__mocks__/defaults';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';

type Args = Pick<NSLimits.DemoReportNotice.Props, 'backLabel'> &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof defaults.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof trustLine.getArgs> & {
    showBeforeActions: boolean;
  };

const Demo = (props: Args) => {
  const {
    backLabel,
    showBeforeActions,
  } = props;

  const defaultProps = defaults.getProps(props)!;
  const cta = actions.getProps(props);
  const trustLineProps = trustLine.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);
  const [isVisible, setIsVisible] = React.useState(false);

  cta.primaryCta.action = () => {
    setIsVisible(true);
  };

  return (
    <Box p={3}>
      <LimitsDemoReportNotice
        {...defaultProps}
        backLabel={backLabel || undefined}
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
  backLabel: '',
  showBeforeActions: false,
  ...ArgsHelper.argsFor([defaults, actions, trustLine, seamlessPurchase]),
};

Demo.defaultProps = defaultProps;

export default Demo;
