import { Box } from '@semcore/base-components';
import { Component, createComponent, Root, sstyled } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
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
import { LimitsUtils } from '../../utils';
import SeamlessPurchaseNotice from '../SeamlessPurchaseNotice/SeamlessPurchaseNotice';

class ModalRoot extends Component<
  NSLimitsModal.Props,
  typeof ModalRoot.enhance,
  {},
  {},
  {},
  typeof ModalRoot.defaultProps
> {
  static displayName = 'Limits.Modal';
  static style = styles;
  static enhance = [uniqueIDEnhancement()] as const;

  static defaultProps = {
    headingLevel: 3,
  } as const;

  renderAdvanced() {
    const { styles, advancedSteps, advancedImage, advancedCustom, headingLevel } = this.asProps;

    if (advancedSteps) {
      const nextHeadingLevel = LimitsUtils.getNextLevel(headingLevel);

      return <Steps {...advancedSteps} headingLevel={nextHeadingLevel} />;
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
    const SModalContent = Box;
    const SModalDescription = Text;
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
      advancedSteps, advancedImage, advancedCustom,
      usage,
      additionalLink,
      headingLevel,
      seamlessPurchase,
      uid,
    } = this.asProps;

    const trustLineId = `${uid}-trustline`;

    const hasCards = Boolean(cards?.length);
    const hasActionCards = cards?.some((card) => Boolean(card.cta));
    const advanced = hasCards ? null : advancedSteps ?? advancedImage ?? advancedCustom;
    const cardHeadingLevel = LimitsUtils.getNextLevel(headingLevel);

    return sstyled(styles)(
      <SModal
        render={UiKitModal}
        p={0}
        sh:withAdvanced={Boolean(advanced)}
        sh:hasCards={hasCards}
        __excludeProps={['title']}
      >
        <SModalContent>
          {usage && <SContentUsageMeter {...usage} />}
          <UiKitModal.Title tag={`h${headingLevel}`} mb={0} mr={usage || Boolean(advanced) ? 0 : undefined}>{title}</UiKitModal.Title>
          <SModalDescription size={300} tag='div'>{description}</SModalDescription>

          {hasCards && cards
            ? (<Cards cards={cards} headingLevel={cardHeadingLevel} />)
            : features?.length ? <Card.List items={features} /> : null}
        </SModalContent>
        {Boolean(advanced) && (
          <SModalAdvanced>
            {this.renderAdvanced()}
          </SModalAdvanced>
        )}

        {!hasActionCards && primaryCta && (
          <SModalActions>
            {primaryCta && (
              <Actions primaryCta={primaryCta} secondaryCta={secondaryCta} size='l' withSeamlessPurchase={Boolean(seamlessPurchase)} trustLineId={trustLineId} />
            )}
            <SModalAdditionActions>
              {trustLine && <TrustLine id={trustLineId} {...(typeof trustLine === 'object' ? trustLine : {})} />}
              {trustLine && additionalLink && (<SDivider orientation='vertical' h={12} m='auto' />)}
              {additionalLink && <Link href={additionalLink.href} size={200}>{additionalLink.text}</Link>}
            </SModalAdditionActions>

            {seamlessPurchase && Boolean(advanced) && (
              <Divider orientation='horizontal' />
            )}
            {seamlessPurchase && <SeamlessPurchaseNotice {...seamlessPurchase} theme={advanced ? 'default' : 'mint'} />}
          </SModalActions>
        )}

        {!advanced && hasActionCards && (
          <SModalFooter />
        )}
      </SModal>,
    );
  }
}

const Modal = createComponent<NSLimitsModal.Component, typeof ModalRoot>(ModalRoot);

export default Modal;
