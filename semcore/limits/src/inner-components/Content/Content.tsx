import { Flex } from '@semcore/base-components';
import { sstyled, Root, Component, createComponent } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import { Text } from '@semcore/typography';
import React from 'react';

import style from './content.shadow.css';
import type { NSLimitsContent } from './Content.type';
import { LimitsUtils } from '../../utils';
import Actions from '../Actions/Actions';
import Card from '../TierCards/Card';
import TrustLine from '../TrustLine/TrustLine';
import UsageMeter from '../UsageMeter/UsageMeter';

class ContentRoot extends Component<
  NSLimitsContent.Props,
  typeof ContentRoot.enhance,
  {},
  {},
  {},
  typeof ContentRoot.defaultProps
> {
  static style = style;
  static enhance = [uniqueIDEnhancement()] as const;

  static displayName = 'Limits.OverlayContent';
  static defaultProps = {
    headingLevel: 3,
  } as const;

  render() {
    const { locale, usage, title, description, headingLevel, uid, styles, features, cards, primaryCta, secondaryCta, trustLine } = this.asProps;

    const titleId = `igc-${uid}-title`;

    const SContent = Root;
    const SContentUsageMeter = UsageMeter;
    const SContentHeader = Flex;
    const SContentTitle = Text;
    const SContentDescription = Text;
    const cardHeadingLevel = LimitsUtils.getNextLevel(headingLevel);

    return sstyled(styles)(
      <SContent
        render={Flex}
        __excludeProps={['title']}
        role='region'
        aria-labelledby={titleId}
      >
        {usage && <SContentUsageMeter locale={locale} {...usage} withMeterIndicator={true} />}
        <SContentHeader>
          <SContentTitle tag={`h${headingLevel}`} id={titleId} size={400} semibold>
            {title}
          </SContentTitle>
          {React.isValidElement(description) ? description : Boolean(description) && <SContentDescription size={300}>{description}</SContentDescription>}
        </SContentHeader>
        {features && (<Card.List items={features} />)}
        {cards && (
          <Flex gap={4} mt={2}>
            {cards.map((card) => {
              return (<Card key={card.title} {...card} headingLevel={cardHeadingLevel} />);
            })}
          </Flex>
        )}
        {primaryCta && (
          <Actions primaryCta={primaryCta} secondaryCta={secondaryCta} size='l' />
        )}
        {trustLine && <TrustLine locale={locale} {...(typeof trustLine === 'object' ? trustLine : {})} />}
      </SContent>,
    );
  }
}

const Content = createComponent<NSLimitsContent.Component, typeof ContentRoot>(ContentRoot);

export default Content;
