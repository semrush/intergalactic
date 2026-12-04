import { Box } from '@semcore/base-components';
import { Component, createComponent, Root, sstyled, type Intergalactic } from '@semcore/core';
import React from 'react';

import style from './overlay.shadow.css';
import type { NSLimitsOverlay } from './Overlay.type';
import Content from '../../inner-components/Content/Content';

class OverlayRoot extends Component<Intergalactic.InternalTypings.InferComponentProps<NSLimitsOverlay.Component>> {
  static style = style;
  static displayName = 'Limits.Overlay';

  render() {
    const SOverlay = Root;

    const { styles } = this.asProps;

    return sstyled(styles)(
      <SOverlay render={Box} __excludeProps={['title']}>
        <Content {...this.asProps} />
      </SOverlay>,
    );
  }
}

const Overlay = createComponent<NSLimitsOverlay.Component, typeof OverlayRoot>(OverlayRoot);

export default Overlay;
