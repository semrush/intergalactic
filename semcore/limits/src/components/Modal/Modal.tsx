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
import TrustLine from '../../inner-components/TrustLine/TrustLine';
import UsageMeter from '../../inner-components/UsageMeter/UsageMeter';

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

  render() {
    const SModal = Root;
    const SModalGrid = Box;
    const SModalContent = Box;
    const SModalAdvanced = Box;
    const SModalActions = Box;
    const SModalFooter = Box;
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
      <SModal render={UiKitModal}>
        <UiKitModal.Overlay>
          <UiKitModal.Window p={0}>
            <SModalGrid sh:withAdvanced={Boolean(advanced)}>
              <SModalContent pb={6}>
                {usage && <SContentUsageMeter locale={locale} {...usage} withMeterIndicator={true} />}
                <UiKitModal.Title mb={4} mr={0}>{title}</UiKitModal.Title>
                <Text size={300}>{description}</Text>

                {hasCards
                  ? (
                      <Flex gap={3} mt={4}>
                        {cards?.map((card) => <Card key={card.title} flex='1 1 200px' {...card} />)}
                      </Flex>
                    )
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
                  {trustLine && <TrustLine locale={locale} {...(typeof trustLine === 'object' ? trustLine : {})} />}
                  {trustLine && additionalLink && (<Divider orientation='vertical' hMin={0} />)}
                  {additionalLink && <Link href={additionalLink.href} size={200}>{additionalLink.text}</Link>}
                </SModalActions>
              )}

              {!advanced && (
                <SModalFooter />
              )}

            </SModalGrid>
          </UiKitModal.Window>
        </UiKitModal.Overlay>
      </SModal>,
    );
  }
}

const Modal = createComponent<NSLimitsModal.Component, typeof ModalRoot>(ModalRoot);

export default Modal;
