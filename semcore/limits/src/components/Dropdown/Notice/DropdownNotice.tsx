import { Flex } from '@semcore/base-components';
import { Component, createComponent, Root, sstyled, type Intergalactic } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import Divider from '@semcore/divider';
import { Text } from '@semcore/typography';
import React from 'react';

import style from './dropdown-notice.shadow.css';
import type { NSLimitsDropdownNotice } from './DropdownNotice.type';
import Actions from '../../../inner-components/Actions/Actions';
import TrustLine from '../../../inner-components/TrustLine/TrustLine';
import SeamlessPurchaseNotice from '../../SeamlessPurchaseNotice/SeamlessPurchaseNotice';

class DropdownNoticeRoot extends Component<
  Intergalactic.InternalTypings.InferComponentProps<NSLimitsDropdownNotice.Component>,
  typeof DropdownNoticeRoot.enhance
> {
  static style = style;
  static displayName = 'Limits.DropdownNotice';
  static enhance = [uniqueIDEnhancement()] as const;

  render() {
    const SDropdownNotice = Root;
    const SDropdownNoticeBody = Flex;
    const SDropdownNoticeTitle = Text;
    const SDropdownNoticeText = Text;
    const SDropdownNoticeFooter = Flex;

    const { title, description, primaryCta, secondaryCta, trustLine, styles, seamlessPurchase, uid } = this.asProps;
    const trustLineId = `${uid}-trustline`;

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
          <Actions gap={2} primaryCta={primaryCta} secondaryCta={secondaryCta} size='m' withSeamlessPurchase={Boolean(seamlessPurchase)} trustLineId={trustLineId} />

          {trustLine && <TrustLine id={trustLineId} {...(typeof trustLine === 'object' ? trustLine : {})} />}

          {seamlessPurchase && (
            <>
              <Divider orientation='horizontal' />
              <SeamlessPurchaseNotice {...seamlessPurchase} theme='mint' />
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
