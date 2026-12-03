import { Box, Flex } from '@semcore/base-components';
import Button from '@semcore/button';
import { Component, createComponent, Root, sstyled, type Intergalactic } from '@semcore/core';
import i18nEnhance from '@semcore/core/lib/utils/enhances/i18nEnhance';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import ReloadM from '@semcore/icon/Reload/m';
import CongratsIllustration from '@semcore/illustration/Congrats';
import ErrorIllustration from '@semcore/illustration/PageError';
import Link from '@semcore/link';
import Modal from '@semcore/modal';
import { Text } from '@semcore/typography';
import React from 'react';

import styles from './resultModal.shadow.css';
import type { NSSeamlessPurchaseNoticeResultModal } from './ResultModal.type';
import { SUPPORT_LINK } from '../../constants';
import { localizedMessages } from '../../translations/__intergalactic-dynamic-locales';

class SeamlessPurchaseNoticeResultModalRoot extends Component<
  Intergalactic.InternalTypings.InferComponentProps<NSSeamlessPurchaseNoticeResultModal.Component>,
  typeof SeamlessPurchaseNoticeResultModalRoot.enhance
> {
  static displayName = 'Limits.SeamlessPurchaseNoticeResultModal';
  static enhance = [i18nEnhance(localizedMessages), uniqueIDEnhancement()] as const;
  static style = styles;

  handleGotItClick = (event: React.MouseEvent) => {
    this.asProps.onClose?.('onCloseClick', event);
  };

  renderSuccess() {
    if (this.asProps.state === 'success') {
      const { styles, getI18nText, ctaAction, title, description } = this.asProps;
      const SContainer = Flex;
      const STextBlock = Flex;
      const STitle = Modal.Title;
      const SDescription = Text;

      return sstyled(styles)(
        <SContainer>
          <CongratsIllustration w={130} h={130} primaryColor='illustration-violet' secondaryColor='gray-800' />
          <STextBlock direction='column' alignItems='center' textAlign='center'>
            <STitle use='primary' semibold>{title}</STitle>
            <SDescription size={300}>{description}</SDescription>
          </STextBlock>
          <Button use='primary' onClick={ctaAction ?? this.handleGotItClick} size='l'>
            {getI18nText('seamlessPurchaseNotice.successModal.gotIdButton')}
          </Button>
        </SContainer>,
      );
    }

    return null;
  }

  renderError() {
    if (this.asProps.state === 'error') {
      const { styles, getI18nText, ctaAction, supportLink = SUPPORT_LINK } = this.asProps;
      const SContainer = Flex;
      const STextBlock = Flex;
      const STitle = Modal.Title;
      const SDescription = Text;

      return sstyled(styles)(
        <SContainer>
          <ErrorIllustration w={200} h={200} primaryColor='illustration-orange' />
          <STextBlock direction='column' alignItems='center'>
            <STitle use='primary' semibold>{getI18nText('seamlessPurchaseNotice.errorModal.title')}</STitle>
            <SDescription size={300} textAlign='center'>{getI18nText('seamlessPurchaseNotice.errorModal.description')}</SDescription>
          </STextBlock>
          <Flex direction='column' gap={3} alignItems='center'>
            <Button addonLeft={ReloadM} use='primary' onClick={ctaAction} size='l'>
              {getI18nText('seamlessPurchaseNotice.errorModal.tryAgainButton')}
            </Button>
            <Link href={supportLink}>{getI18nText('seamlessPurchaseNotice.errorModal.contactSupportLink')}</Link>
          </Flex>
        </SContainer>,
      );
    }

    return null;
  }

  render() {
    const SModal = Root;

    const { styles, state } = this.asProps;

    return sstyled(styles)(
      <SModal render={Modal} __excludeProps={['title']}>
        {state === 'success' ? this.renderSuccess() : this.renderError()}
      </SModal>,
    );
  }
}

const ResultModal = createComponent<
  NSSeamlessPurchaseNoticeResultModal.Component,
  typeof SeamlessPurchaseNoticeResultModalRoot
>(SeamlessPurchaseNoticeResultModalRoot);

export default ResultModal;
