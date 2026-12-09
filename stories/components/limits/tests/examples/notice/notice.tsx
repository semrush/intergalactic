import type { NSLimits } from '@semcore/limits';
import { SeamlessPurchaseNotice, LimitsNotice } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';

import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actionsOptionalSecondary as actions } from '../../../__mocks__/actions';
import { defaults } from '../../../__mocks__/defaults';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';
import { usage } from '../../../__mocks__/usage';

type Args = Pick<NSLimits.Notice.Props, 'theme' | 'closable'> &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof defaults.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof trustLine.getArgs> &
  ReturnType<typeof usage.getArgs>;

const Demo = (props: Args) => {
  const defaultProps = defaults.getProps(props)!;
  const cta = actions.getProps(props);
  const trustLineProps = trustLine.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);
  const usageProps = usage.getProps(props);
  const [isVisible, setIsVisible] = React.useState(false);

  cta.primaryCta.action = () => {
    setIsVisible(true);
  };

  return (
    <Box p={3}>
      <LimitsNotice
        {...defaultProps}
        theme={props.theme}
        primaryCta={cta.primaryCta}
        secondaryCta={cta.secondaryCta}
        trustLine={trustLineProps}
        usage={usageProps}
        closable={props.closable}
        onClose={console.log}
        seamlessPurchase={seamlessPurchaseProps}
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
  );
};

export const defaultProps: Args = {
  theme: 'default',
  closable: true,
  ...ArgsHelper.argsFor([defaults, actions, seamlessPurchase, trustLine, usage]),
};

Demo.defaultProps = defaultProps;

export default Demo;
