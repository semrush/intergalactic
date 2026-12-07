import { LimitsModal } from '@semcore/limits';
import React from 'react';

import type { additionalLink, defaults, steps } from './defaults';
import { actions } from '../../../__mocks__/actions';
import { features } from '../../../__mocks__/features';
import { trustLine } from '../../../__mocks__/trustLine';
import { usage } from '../../../__mocks__/usage';

type ListArgs = typeof defaults & typeof additionalLink & { steps: typeof steps } & ReturnType<typeof actions.getArgs> & ReturnType<typeof features.getArgs> & ReturnType<typeof usage.getArgs> & ReturnType<typeof trustLine.getArgs>;

function Demo(props: ListArgs) {
  const usageProps = usage.getProps(props);
  const trustLineProps = trustLine.getProps(props);
  const featuresProps = features.getProps(props) ?? [];
  const cta = actions.getProps(props);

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
      advancedSteps={props.steps && {
        title: props.steps.title,
        current: props.steps.current,
        selected: props.steps.selected,
        normal: props.steps.normal,
      }}
    />
  );
}

export default Demo;
