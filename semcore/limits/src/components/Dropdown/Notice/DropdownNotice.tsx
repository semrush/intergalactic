import { Flex } from '@semcore/base-components';
import { Component, createComponent, Root, sstyled, type Intergalactic } from '@semcore/core';
import Divider from '@semcore/divider';
import { Text } from '@semcore/typography';
import React from 'react';

import style from './dropdown-notice.shadow.css';
import type { NSLimitsDropdownNotice } from './DropdownNotice.type';
import Action from '../../../inner-components/Actions/Action';
import TrustLine from '../../../inner-components/TrustLine/TrustLine';
import SeamlessPurchaseNotice from '../../SeamlessPurchaseNotice/SeamlessPurchaseNotice';

class DropdownNoticeRoot extends Component<
  Intergalactic.InternalTypings.InferComponentProps<NSLimitsDropdownNotice.Component>
> {
  static style = style;
  static displayName = 'Limits.DropdownNotice';

  render() {
    const SDropdownNotice = Root;
    const SDropdownNoticeBody = Flex;
    const SDropdownNoticeTitle = Text;
    const SDropdownNoticeText = Text;
    const SDropdownNoticeFooter = Flex;
    const SDropdownNoticeActions = Flex;

    const { title, description, primaryCta, secondaryCta, trustLine, locale, styles, seamlessPurchase } = this.asProps;
    const isProcessing = seamlessPurchase?.state === 'processing';

    return sstyled(styles)(
      <SDropdownNotice render={Flex} __excludeProps={['title']}>
        <SDropdownNoticeBody>
          {title && (
            <SDropdownNoticeTitle tag='div' size={300} fontWeight='bold'>
              {title}
            </SDropdownNoticeTitle>
          )}
          <SDropdownNoticeText tag='div' size={200}>
            {description}
          </SDropdownNoticeText>
        </SDropdownNoticeBody>
        <SDropdownNoticeFooter>
          <SDropdownNoticeActions>
            <Action {...primaryCta} use='primary' size='m' disabled={isProcessing} />
            {secondaryCta && (<Action {...secondaryCta} use='secondary' size='m' disabled={isProcessing} />)}
          </SDropdownNoticeActions>
          {trustLine && <TrustLine locale={locale} {...(typeof trustLine === 'object' ? trustLine : {})} />}

          {seamlessPurchase && (
            <>
              <Divider orientation='horizontal' />
              <SeamlessPurchaseNotice {...seamlessPurchase} />
            </>
          )}
        </SDropdownNoticeFooter>
      </SDropdownNotice>,
    );
  }
}

const DropdownNotice = createComponent<
  NSLimitsDropdownNotice.Component,
  typeof DropdownNoticeRoot
>(DropdownNoticeRoot);

export default DropdownNotice;
