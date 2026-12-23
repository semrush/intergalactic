import { Flex } from '@semcore/base-components';
import type { Intergalactic } from '@semcore/core';
import { sstyled, Root, Component, createComponent } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import type { ILimitsMFProvider } from '@semcore/limits-mf-provider';
import React from 'react';

import Action from './Action';
import style from './actions.shadow.css';
import type { NSLimitsActions } from './Actions.type';
import { Context } from '../../components/Context/Context';

class ActionsRoot extends Component<
  Intergalactic.InternalTypings.InferComponentProps<NSLimitsActions.Component>,
  typeof ActionsRoot.enhance,
  {},
  {},
  {},
  {},
  ILimitsMFProvider | undefined
> {
  static style = style;
  static enhance = [uniqueIDEnhancement()] as const;
  static contextType = Context;

  static displayName = 'Limits.Actions';

  render() {
    const SContainer = Root;
    const limitsProvider = this.context;
    const { styles, primaryCta, secondaryCta, size, withSeamlessPurchase, trustLineId } = this.asProps;
    const isDisabledPrimary = primaryCta?.disabled || withSeamlessPurchase && limitsProvider === undefined;

    return sstyled(styles)(
      <SContainer render={Flex}>
        {primaryCta && (<Action {...primaryCta} use='primary' size={size} disabled={isDisabledPrimary} aria-describedby={trustLineId} />)}
        {secondaryCta && (<Action {...secondaryCta} use='secondary' size={size} />)}
      </SContainer>,
    );
  }
}

const Actions = createComponent<NSLimitsActions.Component, typeof ActionsRoot>(ActionsRoot);

export default Actions;
