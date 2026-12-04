import { Flex } from '@semcore/base-components';
import Button from '@semcore/button';
import type { Intergalactic } from '@semcore/core';
import { sstyled, Root, Component, createComponent } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import Link from '@semcore/link';
import React from 'react';

import Action from './Action';
import style from './actions.shadow.css';
import type { NSLimitsActions } from './Actions.type';

class ActionsRoot extends Component<
  Intergalactic.InternalTypings.InferComponentProps<NSLimitsActions.Component>,
  typeof ActionsRoot.enhance
> {
  static style = style;
  static enhance = [uniqueIDEnhancement()] as const;

  static displayName = 'Limits.Actions';

  render() {
    const { styles, primaryCta, secondaryCta, size } = this.asProps;

    const SContainer = Root;

    return sstyled(styles)(
      <SContainer render={Flex}>
        {primaryCta && (<Action {...primaryCta} use='primary' size={size} />)}
        {secondaryCta && (<Action {...secondaryCta} use='secondary' size={size} />)}
      </SContainer>,
    );
  }
}

const Actions = createComponent<NSLimitsActions.Component, typeof ActionsRoot>(ActionsRoot);

export default Actions;
