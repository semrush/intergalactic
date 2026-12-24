import { Box, Flex } from '@semcore/base-components';
import { Component, createComponent, Root, sstyled, type Intergalactic } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import Divider from '@semcore/divider';
import { Text } from '@semcore/typography';
import React from 'react';

import style from './overlay.shadow.css';
import type { NSLimitsOverlay } from './Overlay.type';
import Actions from '../../inner-components/Actions/Actions';
import Card from '../../inner-components/TierCards/Card';
import Cards from '../../inner-components/TierCards/Cards';
import TrustLine from '../../inner-components/TrustLine/TrustLine';
import UsageMeter from '../../inner-components/UsageMeter/UsageMeter';
import { LimitsUtils } from '../../utils';
import SeamlessPurchaseNotice from '../SeamlessPurchaseNotice/SeamlessPurchaseNotice';

class OverlayRoot extends Component<
  Intergalactic.InternalTypings.InferComponentProps<NSLimitsOverlay.Component>,
  typeof OverlayRoot.enhance,
  {},
  {},
  {},
  typeof OverlayRoot.defaultProps
> {
  static style = style;
  static displayName = 'Limits.Overlay';
  static enhance = [uniqueIDEnhancement()] as const;

  static defaultProps = {
    headingLevel: 3,
  } as const;

  render() {
    const {
      styles,
      usage,
      title,
      description,
      headingLevel,
      uid,
      features,
      cards,
      primaryCta,
      secondaryCta,
      trustLine,
      seamlessPurchase,
    } = this.asProps;

    const titleId = `igc-${uid}-title`;
    const trustLineId = `${uid}-trustline`;

    const SOverlay = Box;
    const SContentWrapper = Box;
    const SContent = Root;
    const SContentUsageMeter = UsageMeter;
    const SContentHeader = Flex;
    const SContentTitle = Text;
    const SContentDescription = Text;
    const cardHeadingLevel = LimitsUtils.getNextLevel(headingLevel);
    const hasActionCards = cards?.some((card) => Boolean(card.cta));

    return sstyled(styles)(
      <SOverlay>
        <SContentWrapper>
          <SContent
            render={Flex}
            __excludeProps={['title']}
            role='region'
            aria-labelledby={titleId}
          >
            {usage && <SContentUsageMeter {...usage} />}
            <SContentHeader>
              <SContentTitle tag={`h${headingLevel}`} id={titleId} size={400} semibold>
                {title}
              </SContentTitle>
              {React.isValidElement(description) ? description : Boolean(description) && <SContentDescription size={300}>{description}</SContentDescription>}
            </SContentHeader>
            {features?.length > 0 && (<Box wMax={620}><Card.List items={features} /></Box>)}
            {cards && (<Cards cards={cards} headingLevel={cardHeadingLevel} />)}
            {!hasActionCards && (
              <>
                {primaryCta && (<Actions primaryCta={primaryCta} secondaryCta={secondaryCta} size='l' withSeamlessPurchase={Boolean(seamlessPurchase)} trustLineId={trustLineId} />)}

                {trustLine && <TrustLine id={trustLineId} {...(typeof trustLine === 'object' ? trustLine : {})} />}

                {seamlessPurchase && (
                  <>
                    <Divider orientation='horizontal' w={120} />
                    <SeamlessPurchaseNotice {...seamlessPurchase} />
                  </>
                )}
              </>
            )}
          </SContent>
        </SContentWrapper>
      </SOverlay>,
    );
  }
}

const Overlay = createComponent<NSLimitsOverlay.Component, typeof OverlayRoot>(OverlayRoot);

export default Overlay;
