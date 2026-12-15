import { Box, Flex } from '@semcore/base-components';
import { ButtonLink } from '@semcore/button';
import { Component, createComponent, Root, sstyled } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import InfoM from '@semcore/icon/Info/m';
import type { LimitsProvider } from '@semcore/limits-mf-provider';
import Link from '@semcore/link';
import Skeleton from '@semcore/skeleton';
import Spin from '@semcore/spin';
import { DescriptionTooltip } from '@semcore/tooltip';
import { Text } from '@semcore/typography';
import React from 'react';

import ResultModal from './ResultModal';
import style from './SeamlessPurchaseNotice.shadow.css';
import type { NSSeamlessPurchaseNotice } from './SeamlessPurchaseNotice.type';
import { Context } from '../Context/Context';

class SeamlessPurchaseNoticeRoot extends Component<
  NSSeamlessPurchaseNotice.Props,
  typeof SeamlessPurchaseNoticeRoot.enhance,
  {},
  {},
  {},
  NSSeamlessPurchaseNotice.DefaultProps,
  LimitsProvider | undefined
> {
  static style = style;
  static displayName = 'Limits.SeamlessPurchaseNotice';
  static enhance = [uniqueIDEnhancement()] as const;
  static contextType = Context;

  static defaultProps: NSSeamlessPurchaseNotice.DefaultProps = {
    state: 'default',
  };

  render() {
    const SContainer = Root;
    const STitle = Text;
    const SDescription = Text;
    const SDescriptionTooltipTrigger = DescriptionTooltip.Trigger;

    const { styles, price, name, hideDescriptionTooltip, state, processingDescription } = this.asProps;

    const limitsProvider = this.context;

    if (limitsProvider === undefined) {
      return sstyled(styles)(
        <SContainer render={Box} __excludeProps={['name']}>
          <Skeleton h={24}>
            <Skeleton.Text width='60%' />
            <Skeleton.Text y={18} />
          </Skeleton>
        </SContainer>,
      );
    }

    const getI18nText = limitsProvider.getI18nText;
    const TAX_COLLECTED_KB = limitsProvider.getLink('taxCollectedKb');

    if (state === 'processing') {
      return sstyled(styles)(
        <SContainer render={Box} __excludeProps={['name']}>
          <STitle tag={[Flex, 'p']} alignItems='center' gap={1.5}>
            <Spin size='xs' />
            <Text use='primary' size={200} semibold>{getI18nText('seamlessPurchaseNotice.processingState.title')}</Text>
          </STitle>
          <SDescription tag='p' use='secondary' size={200}>
            {processingDescription ?? getI18nText('seamlessPurchaseNotice.processingState.description', { b: (chunk: React.ReactNode[]) => <b key=''>{chunk}</b> })}
          </SDescription>
        </SContainer>,
      );
    }

    return sstyled(styles)(
      <SContainer render={Box} __excludeProps={['name']}>
        <STitle tag='p'>
          <Text use='primary' size={200} semibold>{getI18nText('seamlessPurchaseNotice.title', { price })}</Text>
          {!hideDescriptionTooltip && (
            <DescriptionTooltip placement='right'>
              <SDescriptionTooltipTrigger
                tag={ButtonLink}
                addonLeft={InfoM}
                color='icon-secondary-neutral'
                aria-label={getI18nText('seamlessPurchaseNotice.showDetails:aria-labels')}
              />
              <DescriptionTooltip.Popper aria-label={getI18nText('seamlessPurchaseNotice.showDetails:aria-labels')}>
                <Text>{getI18nText('seamlessPurchaseNotice.descriptionDetails')}</Text>
                <br />
                <br />
                <Text italic={true}>
                  {getI18nText('seamlessPurchaseNotice.descriptionDetailsAboutPrice', {
                    a: (chunk: React.ReactNode[]) => <Link key={TAX_COLLECTED_KB} href={TAX_COLLECTED_KB}>{chunk}</Link>,
                  })}
                </Text>
              </DescriptionTooltip.Popper>
            </DescriptionTooltip>
          )}
        </STitle>
        <SDescription tag='p' use='secondary' size={200}>
          {getI18nText('seamlessPurchaseNotice.description', { name, price })}
        </SDescription>
      </SContainer>,
    );
  }
};

const SeamlessPurchaseNotice = createComponent<NSSeamlessPurchaseNotice.Component, typeof SeamlessPurchaseNoticeRoot>(SeamlessPurchaseNoticeRoot);

SeamlessPurchaseNotice.ResultModal = ResultModal;

export default SeamlessPurchaseNotice;
