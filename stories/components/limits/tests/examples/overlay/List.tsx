import { LimitsOverlay } from '@semcore/limits';
import React from 'react';

import { defaults } from './defaults';
import { ArgsHelper } from '../../../../../utils/ArgsHelper';
import { actions } from '../../../__mocks__/actions';
import { features } from '../../../__mocks__/features';
import { trustLine } from '../../../__mocks__/trustLine';
import { usage } from '../../../__mocks__/usage';

type Args = typeof defaults & ReturnType<typeof actions.getArgs> & ReturnType<typeof features.getArgs> & ReturnType<typeof usage.getArgs> & ReturnType<typeof trustLine.getArgs>;

export const defaultListProps: Args = { ...defaults, ...ArgsHelper.argsFor([actions, features, usage, trustLine]) };

function Demo(args: Partial<Args>) {
  const props: Args = { ...defaultListProps, ...args };
  const usageProps = usage.getProps(props);
  const trustLineProps = trustLine.getProps(props);
  const featuresProps = features.getProps(props) ?? [];
  const cta = actions.getProps(props);

  return (
    <LimitsOverlay
      title={props.title}
      description={props.description}
      headingLevel={props.headingLevel}
      locale={props.locale}
      trustLine={trustLineProps}
      features={featuresProps}
      primaryCta={cta.primaryCta}
      secondaryCta={cta.secondaryCta}
      usage={usageProps}
    />
  );
}

export default Demo;
