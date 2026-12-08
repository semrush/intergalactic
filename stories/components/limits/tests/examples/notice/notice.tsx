import type { NSLimits } from '@semcore/limits';
import { SeamlessPurchaseNotice, LimitsNotice } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';

import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actions } from '../../../__mocks__/actions';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';
import { usage } from '../../../__mocks__/usage';

type Args = Pick<NSLimits.Notice.Props, 'title' | 'description' | 'theme' | 'closable' | 'locale'> &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof trustLine.getArgs> &
  ReturnType<typeof usage.getArgs>;

const Demo = (props: Args) => {
  const {
    title,
    description,
    theme,
    closable,
    locale,
  } = props;

  const cta = actions.getProps(props);
  const trustLineProps = trustLine.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);
  const usageProps = usage.getProps(props);
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <Box p={3}>
      <LimitsNotice
        title={title}
        description={description}
        theme={theme}
        locale={locale}
        primaryCta={cta.primaryCta}
        secondaryCta={cta.secondaryCta}
        trustLine={trustLineProps}
        usage={usageProps}
        closable={closable}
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
  title: 'Title',
  description: 'Description, refer to the UX Copy page for the guidelines',
  theme: 'default',
  closable: true,
  locale: 'en',
  ...ArgsHelper.argsFor([actions, seamlessPurchase, trustLine, usage]),
};

Demo.defaultProps = defaultProps;

export default Demo;
