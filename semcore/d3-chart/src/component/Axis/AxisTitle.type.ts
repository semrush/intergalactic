import type { Intergalactic } from '@semcore/core';
import type { NSText } from '@semcore/typography';

declare namespace NSAxisTitle {
  type Props = NSText.Props & {
    /**
     * Position of the title relative to the chart plot.
     * `top` / `bottom` are used for X axis, `left` / `right` - for Y axis.
     */
    titlePosition: 'top' | 'right' | 'bottom' | 'left';
    /**
     * Locale of the chart.
     */
    locale?: NavigatorLanguage['language'];
    /**
     * For vertical titles disables characters rotation while puts
     * characters into the vertical column for better reading in some languages.
     * @default true for `zh` and `ja` locales and false for all others.
     */
    verticalWritingMode?: boolean;
  };

  type Component = Intergalactic.Component<NSText.Component, Props>;
}

export type { NSAxisTitle };
