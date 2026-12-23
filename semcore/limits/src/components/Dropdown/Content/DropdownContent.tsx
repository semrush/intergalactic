import { Box, Flex } from '@semcore/base-components';
import { Component, createComponent, Root, sstyled, type Intergalactic } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import Divider from '@semcore/divider';
import { Text } from '@semcore/typography';
import React from 'react';

import style from './dropdown-content.shadow.css';
import type { NSLimitsDropdownContent } from './DropdownContent.type';
import Actions from '../../../inner-components/Actions/Actions';
import TrustLine from '../../../inner-components/TrustLine/TrustLine';
import UsageMeter from '../../../inner-components/UsageMeter/UsageMeter';
import SeamlessPurchaseNotice from '../../SeamlessPurchaseNotice/SeamlessPurchaseNotice';

class DropdownContentRoot extends Component<
  Intergalactic.InternalTypings.InferComponentProps<NSLimitsDropdownContent.Component>,
  typeof DropdownContentRoot.enhance
> {
  static style = style;
  static displayName = 'Limits.DropdownContent';
  static enhance = [uniqueIDEnhancement()] as const;

  render() {
    const SDropdownContent = Root;
    const SDropdownContentHeader = Box;
    const SDropdownContentBody = Flex;
    const SDropdownContentContent = Flex;
    const SDropdownContentTitle = Text;
    const SDropdownContentText = Text;
    const SDropdownContentUsageList = Flex;
    const SDropdownContentFooter = Flex;

    const {
      title,
      description,
      primaryCta,
      secondaryCta,
      trustLine,
      usage,
      styles,
      seamlessPurchase,
      uid,
    } = this.asProps;

    const trustLineId = `${uid}-trustline`;

    const usageList = Array.isArray(usage) ? usage : undefined;
    const usageHeader = usage && !Array.isArray(usage) ? usage : undefined;

    return sstyled(styles)(
      <SDropdownContent render={Flex} __excludeProps={['title']}>
        <SDropdownContentBody>
          {usageHeader && (
            <SDropdownContentHeader>
              <UsageMeter {...usageHeader} />
            </SDropdownContentHeader>
          )}
          <SDropdownContentContent>
            <SDropdownContentTitle tag='div' size={200} fontWeight='bold'>
              {title}
            </SDropdownContentTitle>
            <SDropdownContentText tag='div' size={200}>
              {description}
            </SDropdownContentText>
            {usageList && usageList.length > 0 && (
              <SDropdownContentUsageList>
                {usageList.map((usageProps, index) => (
                  <UsageMeter key={index} {...usageProps} />
                ))}
              </SDropdownContentUsageList>
            )}
          </SDropdownContentContent>
        </SDropdownContentBody>
        <SDropdownContentFooter>
          <Actions primaryCta={primaryCta} secondaryCta={secondaryCta} size='m' withSeamlessPurchase={Boolean(seamlessPurchase)} trustLineId={trustLineId} />
          {trustLine && <TrustLine id={trustLineId} {...(typeof trustLine === 'object' ? trustLine : {})} />}

          {seamlessPurchase && (
            <>
              <Divider orientation='horizontal' />
              <SeamlessPurchaseNotice {...seamlessPurchase} theme='mint' />
            </>
          )}
        </SDropdownContentFooter>
      </SDropdownContent>,
    );
  }
}

const DropdownContent = createComponent<NSLimitsDropdownContent.Component, typeof DropdownContentRoot>(DropdownContentRoot);

export default DropdownContent;
