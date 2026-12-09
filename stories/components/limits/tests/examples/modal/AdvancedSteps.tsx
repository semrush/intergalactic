import { LimitsModal } from '@semcore/limits';
import React from 'react';

import type { additionalLink, steps } from './defaults';
import { actions } from '../../../__mocks__/actions';
import { defaults } from '../../../__mocks__/defaults';
import { features } from '../../../__mocks__/features';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';
import { usage } from '../../../__mocks__/usage';

type ListArgs = typeof additionalLink & { steps: typeof steps } &
  ReturnType<typeof defaults.getArgs> &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof features.getArgs> &
  ReturnType<typeof usage.getArgs> &
  ReturnType<typeof trustLine.getArgs>;

function Demo(props: ListArgs) {
  const defaultProps = defaults.getProps(props)!;
  const usageProps = usage.getProps(props);
  const trustLineProps = trustLine.getProps(props);
  const featuresProps = features.getProps(props) ?? [];
  const cta = actions.getProps(props);
  const seamlessPurchaseProps = seamlessPurchase.getProps(props);

  return (
    <LimitsModal
      visible={true}
      {...defaultProps}
      trustLine={trustLineProps}
      primaryCta={cta.primaryCta}
      secondaryCta={cta.secondaryCta}
      features={featuresProps}
      additionalLink={props.additionalLink}
      usage={usageProps}
      advancedSteps={props.steps}
      seamlessPurchase={seamlessPurchaseProps}
    />
  );
}

export default Demo;
