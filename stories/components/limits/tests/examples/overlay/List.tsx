import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actions } from '../../../__mocks__/actions';
import { defaults } from '../../../__mocks__/defaults';
import { features } from '../../../__mocks__/features';
import { seamlessPurchase } from '../../../__mocks__/seamlessPurchase';
import { trustLine } from '../../../__mocks__/trustLine';
import { usage } from '../../../__mocks__/usage';

type Args = ReturnType<typeof defaults.getArgs> &
  ReturnType<typeof actions.getArgs> &
  ReturnType<typeof features.getArgs> &
  ReturnType<typeof seamlessPurchase.getArgs> &
  ReturnType<typeof usage.getArgs> &
  ReturnType<typeof trustLine.getArgs>;

export const defaultListProps: Args = ArgsHelper.argsFor([defaults, actions, features, usage, trustLine, seamlessPurchase]);

function Demo(args: Args) {
  // const props: Args = { ...defaultListProps, ...args };
  const defaultProps = defaults.getProps(args);
  const usageProps = usage.getProps(args);
  const trustLineProps = trustLine.getProps(args);
  const featuresProps = features.getProps(args) ?? [];
  const cta = actions.getProps(args);
  const seamlessPurchaseProps = seamlessPurchase.getProps(args);

  return (
    <LimitsOverlay
      {...defaultProps}
      trustLine={trustLineProps}
      features={featuresProps}
      primaryCta={cta.primaryCta}
      secondaryCta={cta.secondaryCta}
      usage={usageProps}
      seamlessPurchase={seamlessPurchaseProps}
    />
  );
}

export default Demo;
