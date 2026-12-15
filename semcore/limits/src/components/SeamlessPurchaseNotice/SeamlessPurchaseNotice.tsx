import { Box, Flex } from '@semcore/base-components';
import { ButtonLink } from '@semcore/button';
import { Component, createComponent, Root, sstyled } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import InfoM from '@semcore/icon/Info/m';
import type { LimitsProvider } from '@semcore/limits-mf-provider';
import Skeleton from '@semcore/skeleton';
import Spin from '@semcore/spin';
import { DescriptionTooltip } from '@semcore/tooltip';
import { Text } from '@semcore/typography';
import React from 'react';

import ResultModal from './ResultModal';
import style from './seamlessPurchaseNotice.shadow.css';
import type { NSSeamlessPurchaseNotice } from './SeamlessPurchaseNotice.type';
import { Context } from '../Context/Context';

class SeamlessPurchaseNoticeRoot extends Component<
  NSSeamlessPurchaseNotice.Props,
  typeof SeamlessPurchaseNoticeRoot.enhance,
  {},
  {},
  {},
  NSSeamlessPurchaseNotice.DefaultProps,
  LimitsProvider<React.ReactNode> | undefined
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

    if (state === 'processing') {
      return sstyled(styles)(
        <SContainer render={Box} __excludeProps={['name']}>
          <STitle tag={[Flex, 'p']} alignItems='center' gap={1.5}>
            <Spin size='xs' />
            <Text use='primary' size={200} semibold>{limitsProvider.spn.processing.title()}</Text>
          </STitle>
          <SDescription tag='p' use='secondary' size={200}>
            {processingDescription ?? limitsProvider.spn.processing.description()}
          </SDescription>
        </SContainer>,
      );
    }

    return sstyled(styles)(
      <SContainer render={Box} __excludeProps={['name']}>
        <STitle tag='p'>
          <Text use='primary' size={200} semibold>{limitsProvider.spn.default.title({ price })}</Text>
          {!hideDescriptionTooltip && (
            <DescriptionTooltip placement='right'>
              <SDescriptionTooltipTrigger
                tag={ButtonLink}
                addonLeft={InfoM}
                color='icon-secondary-neutral'
                aria-label={limitsProvider.spn.default.showDetailsAriaLabel()}
              />
              <DescriptionTooltip.Popper aria-label={limitsProvider.spn.default.showDetailsAriaLabel()}>
                <Text>{limitsProvider.spn.default.descriptionDetails()}</Text>
                <br />
                <br />
                <Text italic={true}>
                  {limitsProvider.spn.default.descriptionDetailsAboutPrice()}
                </Text>
              </DescriptionTooltip.Popper>
            </DescriptionTooltip>
          )}
        </STitle>
        <SDescription tag='p' use='secondary' size={200}>
          {limitsProvider.spn.default.description({ name, price })}
        </SDescription>
      </SContainer>,
    );
  }
};

const SeamlessPurchaseNotice = createComponent<NSSeamlessPurchaseNotice.Component, typeof SeamlessPurchaseNoticeRoot>(SeamlessPurchaseNoticeRoot);

SeamlessPurchaseNotice.ResultModal = ResultModal;

export default SeamlessPurchaseNotice;
