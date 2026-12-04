import { Flex } from '@semcore/base-components';
import Button from '@semcore/button';
import type { Intergalactic } from '@semcore/core';
import { sstyled, Root, Component, createComponent } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import Link from '@semcore/link';
import React from 'react';

import style from './actions.shadow.css';
import type { NSLimitsActions } from './Actions.type';
import TrustLine from '../../inner-components/TrustLine/TrustLine';

class ActionsRoot extends Component<
  Intergalactic.InternalTypings.InferComponentProps<NSLimitsActions.Component>,
  typeof ActionsRoot.enhance
> {
  static style = style;
  static enhance = [uniqueIDEnhancement()] as const;

  static displayName = 'Limits.Actions';

  render() {
    const { styles, primaryCta, secondaryCta, trustLine, locale } = this.asProps;

    const SContainer = Root;

    return sstyled(styles)(
      <SContainer render={Flex}>
        {primaryCta && (
          primaryCta.href !== undefined
            ? <Button use='primary' tag='a' href={primaryCta.href}>{primaryCta.text}</Button>
            : <Button use='primary' onClick={primaryCta.action}>{primaryCta.text}</Button>
        )}
        {secondaryCta && (
          secondaryCta.href !== undefined
            ? (secondaryCta.viewType === 'button'
                ? <Button tag='a' href={secondaryCta.href} use='secondary'>{secondaryCta.text}</Button>
                : <Link href={secondaryCta.href}>{secondaryCta.text}</Link>
              )
            : <Button onClick={secondaryCta.action} use='secondary'>{secondaryCta.text}</Button>
        )}
        {trustLine && <TrustLine locale={locale} {...(typeof trustLine === 'object' ? trustLine : {})} />}
      </SContainer>,
    );
  }
}

const Actions = createComponent<NSLimitsActions.Component, typeof ActionsRoot>(ActionsRoot);

export default Actions;
