import { Box, Flex } from '@semcore/base-components';
import Button from '@semcore/button';
import { Component, createComponent, Root, sstyled } from '@semcore/core';
import Divider from '@semcore/divider';
import Link from '@semcore/link';
import UiKitModal from '@semcore/modal';
import { Text } from '@semcore/typography';
import React from 'react';

import styles from './modal.shadow.css';
import type { NSLimitsModal } from './Modal.type';
import Actions from '../../inner-components/Actions/Actions';
import Steps from '../../inner-components/Steps/Steps';
import Card from '../../inner-components/TierCards/Card';
import Cards from '../../inner-components/TierCards/Cards';
import TrustLine from '../../inner-components/TrustLine/TrustLine';
import UsageMeter from '../../inner-components/UsageMeter/UsageMeter';
import type { NextHeadingLevel } from '../../utils';

class ModalRoot extends Component<NSLimitsModal.Props> {
  static displayName = 'Limits.Modal';
  static style = styles;

  renderAdvanced() {
    const { styles, advancedSteps, advancedImage, advancedCustom } = this.asProps;

    if (advancedSteps) {
      return <Steps {...advancedSteps} />;
    }

    if (advancedImage) {
      const SImageWrapper = Box;
      const SImageContent = Box;

      return sstyled(styles)(<SImageWrapper><SImageContent>{advancedImage}</SImageContent></SImageWrapper>);
    }

    const SCustom = Box;
    return sstyled(styles)(<SCustom>{advancedCustom}</SCustom>);
  }

  getCardsHeadingLevel() {
    const { tag } = this.asProps;
    let cardsHeadingLevel: NextHeadingLevel = 3;

    if (typeof tag === 'string' && tag.toLowerCase().startsWith('h')) {
      const numberedTagValue = Number(tag.slice(1));

      if (!isNaN(numberedTagValue) && numberedTagValue >= 2 && numberedTagValue <= 5) {
        cardsHeadingLevel = numberedTagValue + 1 as NextHeadingLevel;
      }
    }

    return cardsHeadingLevel;
  }

  render() {
    const SModal = Root;
    const SModalContent = Box;
    const SModalAdvanced = Box;
    const SModalActions = Box;
    const SModalAdditionActions = Box;
    const SModalFooter = Box;
    const SDivider = Divider;
    const SContentUsageMeter = UsageMeter;
    const {
      title,
      description,
      features,
      cards,
      primaryCta,
      secondaryCta,
      trustLine,
      locale,
      advancedSteps, advancedImage, advancedCustom,
      usage,
      additionalLink,
    } = this.asProps;

    const hasCards = Boolean(cards?.length);
    const hasActionCards = cards?.every((card) => Boolean(card.cta));
    const advanced = hasCards ? null : advancedSteps ?? advancedImage ?? advancedCustom;

    return sstyled(styles)(
      <SModal render={UiKitModal} p={0} __excludeProps={['title']} sh:withAdvanced={Boolean(advanced)} sh:hasCards={hasCards}>
        <SModalContent pb={6}>
          {usage && <SContentUsageMeter locale={locale} {...usage} withMeterIndicator={true} />}
          <UiKitModal.Title mb={0} mr={usage || Boolean(advanced) ? 0 : undefined}>{title}</UiKitModal.Title>
          <Text size={300}>{description}</Text>

          {hasCards && cards
            ? (<Cards cards={cards} headingLevel={this.getCardsHeadingLevel()} />)
            : features?.length ? <Card.List items={features} mt={4} /> : null}
        </SModalContent>
        {Boolean(advanced) && (
          <SModalAdvanced>
            {this.renderAdvanced()}

            <SModalFooter />
          </SModalAdvanced>
        )}

        {!hasActionCards && primaryCta && (
          <SModalActions>
            {primaryCta && (
              <Actions primaryCta={primaryCta} secondaryCta={secondaryCta} size='l' />
            )}
            <SModalAdditionActions>
              {trustLine && <TrustLine locale={locale} {...(typeof trustLine === 'object' ? trustLine : {})} />}
              {trustLine && additionalLink && (<SDivider orientation='vertical' hMin={12} my={4} />)}
              {additionalLink && <Link href={additionalLink.href} size={200}>{additionalLink.text}</Link>}
            </SModalAdditionActions>
          </SModalActions>
        )}

        {!advanced && (
          <SModalFooter />
        )}
      </SModal>,
    );
  }
}

const Modal = createComponent<NSLimitsModal.Component, typeof ModalRoot>(ModalRoot);

export default Modal;
