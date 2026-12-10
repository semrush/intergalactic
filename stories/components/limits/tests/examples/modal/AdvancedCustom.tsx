import { LimitsModal } from '@semcore/limits';
import { Flex } from '@semcore/ui/base-components';
import Button from '@semcore/ui/button';
import React from 'react';

import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actions } from '../../../__mocks__/actions';
import { additionalLink } from '../../../__mocks__/additionalLink';
import { defaults } from '../../../__mocks__/defaults';
import { features } from '../../../__mocks__/features';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';
import { usage } from '../../../__mocks__/usage';

type ListArgs = ReturnType<typeof additionalLink.getArgs> &
  ReturnType<typeof defaults.getArgs> &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof features.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof usage.getArgs> &
  ReturnType<typeof trustLine.getArgs>;

export const defaultAdvancedCustomProps: ListArgs = ArgsHelper.argsFor([defaults, additionalLink, actions, features, usage, trustLine, seamlessPurchase]);

function Demo(props: ListArgs) {
  const [visible, setVisible] = React.useState(true);
  const defaultProps = defaults.getProps(props)!;
  const usageProps = usage.getProps(props);
  const trustLineProps = trustLine.getProps(props);
  const featuresProps = features.getProps(props) ?? [];
  const cta = actions.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);

  return (
    <>
      <Button onClick={() => setVisible(true)}>Open modal</Button>
      <LimitsModal
        visible={visible}
        onClose={() => setVisible(false)}
        {...defaultProps}
        trustLine={trustLineProps}
        primaryCta={cta.primaryCta}
        secondaryCta={cta.secondaryCta}
        features={featuresProps}
        additionalLink={additionalLink.getProps(props)}
        usage={usageProps}
        seamlessPurchase={seamlessPurchaseProps}
        advancedCustom={(
          <Flex w='100%' h='100%' alignItems='center' justifyContent='center'>
            Place for your custom image or message
          </Flex>
        )}
      />
    </>
  );
}

Demo.defaultProps = defaultAdvancedCustomProps;

export default Demo;
