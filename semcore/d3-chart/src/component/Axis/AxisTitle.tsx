import { Component, createComponent, Root, sstyled } from '@semcore/core';
import { Text } from '@semcore/typography';
import * as React from 'react';

import style from './axis.shadow.css';
import type { NSAxisTitle } from './AxisTitle.type';

const VERTICAL_WRITING_LANGUAGES = ['zh', 'ja'];
const VERTICAL_TITLE_POSITIONS = ['top', 'bottom'];

class AxisTitleComponent extends Component<NSAxisTitle.Props> {
  static displayName = 'Axis.Title';
  static style = style;

  private get verticalWritingMode(): boolean {
    const { verticalWritingMode, locale, titlePosition } = this.asProps;

    if (locale === undefined || VERTICAL_TITLE_POSITIONS.includes(titlePosition)) return false;

    if (verticalWritingMode !== undefined) {
      return verticalWritingMode;
    }

    const language = locale.split('-')[0]?.toLowerCase();

    return language !== undefined && VERTICAL_WRITING_LANGUAGES.includes(language);
  }

  render() {
    const SAxisTitle = Root;
    const { styles } = this.asProps;

    return sstyled(styles)(
      <SAxisTitle render={Text} size={100} verticalWritingMode={this.verticalWritingMode} />,
    );
  }
}

export const AxisTitle = createComponent<NSAxisTitle.Component, typeof AxisTitleComponent>(AxisTitleComponent);
