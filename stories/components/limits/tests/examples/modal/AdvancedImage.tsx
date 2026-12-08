import { LimitsModal } from '@semcore/limits';
import { Flex } from '@semcore/ui/base-components';
import React from 'react';

import type { additionalLink, defaults } from './defaults';
import { actions } from '../../../__mocks__/actions';
import { features } from '../../../__mocks__/features';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';
import { usage } from '../../../__mocks__/usage';

type ListArgs = typeof defaults & typeof additionalLink &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof features.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof usage.getArgs> &
  ReturnType<typeof trustLine.getArgs>;

function Demo(props: ListArgs) {
  const usageProps = usage.getProps(props);
  const trustLineProps = trustLine.getProps(props);
  const featuresProps = features.getProps(props) ?? [];
  const cta = actions.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);

  return (
    <LimitsModal
      visible={true}
      title={props.title}
      description={props.description}
      locale={props.locale}
      trustLine={trustLineProps}
      primaryCta={cta.primaryCta}
      secondaryCta={cta.secondaryCta}
      features={featuresProps}
      additionalLink={props.additionalLink}
      usage={usageProps}
      seamlessPurchase={seamlessPurchaseProps}
      advancedImage={(
        <Flex w='360px' h='260px' alignItems='center' justifyContent='center'>
          Place for your custom image or message
        </Flex>
      )}
    />
  );
}

export default Demo;
