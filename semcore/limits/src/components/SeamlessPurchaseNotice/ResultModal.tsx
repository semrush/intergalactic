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

import type { NSSeamlessPurchaseNoticeResultModal } from './ResultModal.type';
import { localizedMessages } from '../../translations/__intergalactic-dynamic-locales';

class SeamlessPurchaseNoticeResultModalRoot extends Component<
  Intergalactic.InternalTypings.InferComponentProps<NSSeamlessPurchaseNoticeResultModal.Component>,
  typeof SeamlessPurchaseNoticeResultModalRoot.enhance
> {
  static displayName = 'Limits.SeamlessPurchaseNoticeResultModal';
  static enhance = [i18nEnhance(localizedMessages), uniqueIDEnhancement()] as const;

  handleGotItClick = (event: React.MouseEvent) => {
    this.asProps.onClose?.('onCloseClick', event);
  };

  renderSuccess() {
    if (this.asProps.state === 'success') {
      const { styles, getI18nText, ctaAction, title, description } = this.asProps;
      const STitle = Modal.Title;
      const SDescription = Text;

      return sstyled(styles)(
        <Flex direction='column' gap={6} alignItems='center' w={440}>
          <CongratsIllustration w={130} h={130} primaryColor='illustration-violet' secondaryColor='gray-800' />
          <Flex direction='column' gap={2} alignItems='center' textAlign='center'>
            <STitle use='primary' semibold size={400}>{title}</STitle>
            <SDescription>{description}</SDescription>
          </Flex>
          <Button use='primary' onClick={ctaAction ?? this.handleGotItClick} size='l'>
            {getI18nText('seamlessPurchaseNotice.successModal.gotIdButton')}
          </Button>
        </Flex>,
      );
    }

    return null;
  }

  renderError() {
    if (this.asProps.state === 'error') {
      const { styles, getI18nText, ctaAction, supportLink } = this.asProps;
      const STitle = Modal.Title;
      const SDescription = Text;

      return sstyled(styles)(
        <Flex direction='column' gap={6} alignItems='center' w={440}>
          <ErrorIllustration w={200} h={200} primaryColor='illustration-orange' />
          <Flex direction='column' gap={2} alignItems='center'>
            <STitle use='primary' semibold size={400}>{getI18nText('seamlessPurchaseNotice.errorModal.title')}</STitle>
            <SDescription>{getI18nText('seamlessPurchaseNotice.errorModal.description')}</SDescription>
          </Flex>
          <Flex direction='column' gap={3} alignItems='center'>
            <Button addonLeft={ReloadM} use='primary' onClick={ctaAction} size='l'>
              {getI18nText('seamlessPurchaseNotice.errorModal.tryAgainButton')}
            </Button>
            <Link href={supportLink}>{getI18nText('seamlessPurchaseNotice.errorModal.contactSupportLink')}</Link>
          </Flex>
        </Flex>,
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
