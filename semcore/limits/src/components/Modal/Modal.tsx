import { Box, Flex } from '@semcore/base-components';
import Button from '@semcore/button';
import { Component, createComponent, Root, sstyled } from '@semcore/core';
import UiKitModal from '@semcore/modal';
import React from 'react';

import styles from './modal.shadow.css';
import type { NSLimitsModal } from './Modal.type';
import Card from '../../inner-components/Cards/Card';
import Steps from '../../inner-components/Steps/Steps';
import TrustLine from '../../inner-components/TrustLine/TrustLine';

class ModalRoot extends Component<NSLimitsModal.Props> {
  static displayName = 'Limits.Modal';
  static style = styles;

  renderAdvanced() {
    const { advancedSteps, advancedImage, advancedCustom } = this.asProps;

    if (advancedSteps) {
      return <Steps {...advancedSteps} />;
    }

    if (advancedImage) {
      return <div {...advancedImage} />;
    }

    return advancedCustom;
  }

  render() {
    const SModal = Root;
    const SModalGrid = Box;
    const SModalContent = Box;
    const SModalAdvanced = Box;
    const SModalActions = Box;
    const {
      title,
      description,
      items,
      cards,
      primaryCta,
      secondaryCta,
      trustLine,
      locale,
    } = this.asProps;

    const hasCards = Boolean(cards?.length);
    const hasActionCards = cards?.every((card) => Boolean(card.cta));
    const advanced = hasCards ? null : this.renderAdvanced();

    return sstyled(styles)(
      <SModal render={UiKitModal}>
        <UiKitModal.Overlay>
          <UiKitModal.Window p={0}>
            <SModalGrid sh:withAdvanced={Boolean(advanced)}>
              <SModalContent pb={6}>
                <UiKitModal.Title>{title}</UiKitModal.Title>
                <Box>{description}</Box>

                {hasCards
                  ? (
                      <Flex gap={3} mt={4}>
                        {cards?.map((card) => <Card key={card.title} flex='1 1 200px' {...card} />)}
                      </Flex>
                    )
                  : items?.length ? <Card.List items={items} mt={4} /> : null}
              </SModalContent>
              {Boolean(advanced) && (
                <SModalAdvanced>
                  {advanced}
                </SModalAdvanced>
              )}

              {!hasActionCards && (
                <SModalActions>
                  <Button use='primary' onClick={primaryCta.action}>{primaryCta.text}</Button>

                  {secondaryCta.href
                    ? (
                        <Button use='secondary' tag='a' href={secondaryCta.href}>{secondaryCta.text}</Button>
                      )
                    : (
                        <Button use='secondary' onClick={secondaryCta.action}>{secondaryCta.text}</Button>
                      )}

                  {trustLine && <TrustLine locale={locale} {...(typeof trustLine === 'object' ? trustLine : {})} />}
                </SModalActions>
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
