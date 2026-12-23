import { Flex, Box } from '@semcore/base-components';
import { Component, createComponent, Root, sstyled, type Intergalactic } from '@semcore/core';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import Divider from '@semcore/divider';
import type { ILimitsMFProvider } from '@semcore/limits-mf-provider';
import SemcoreNotice from '@semcore/notice';
import React from 'react';

import style from './noticeBase.shadow.css';
import type { NSLimitsNoticeBase } from './NoticeBase.type';
import { Context } from '../../components/Context/Context';
import SeamlessPurchaseNotice from '../../components/SeamlessPurchaseNotice/SeamlessPurchaseNotice';
import Action from '../Actions/Action';
import TrustLine from '../TrustLine/TrustLine';

class NoticeBaseRoot extends Component<
  Intergalactic.InternalTypings.InferComponentProps<NSLimitsNoticeBase.Component>,
  typeof NoticeBaseRoot.enhance,
  {},
  {},
  {},
  {},
  ILimitsMFProvider | undefined
> {
  static style = style;
  static displayName = 'Limits.NoticeBase';
  static enhance = [uniqueIDEnhancement()] as const;
  static contextType = Context;

  render() {
    const SNotice = Root;
    const SNoticeLeading = Box;
    const SNoticeHeader = Box;
    const SNoticeBody = Flex;
    const SNoticeContent = Flex;
    const SNoticeTitle = SemcoreNotice.Title;
    const SNoticeText = SemcoreNotice.Text;
    const SNoticeActions = Flex;
    const SSeamlessPurchaseNotice = SeamlessPurchaseNotice;
    const SNoticeCtas = Flex;
    const SNoticeAside = Box;
    const SNoticeDivider = Divider;

    const {
      title,
      description,
      theme = 'default',
      header,
      leading,
      aside,
      beforeActions,
      primaryCta,
      secondaryCta,
      trustLine,
      uid,
      styles,
      seamlessPurchase,
    } = this.asProps;

    const titleId = `igc-${uid}-title`;
    const hasAside = Boolean(aside);
    const limitsProvider = this.context;
    const disabled = primaryCta.disabled || Boolean(seamlessPurchase) && limitsProvider === undefined;
    const trustLineId = `${uid}-trustline`;

    return sstyled(styles)(
      <SNotice
        render={SemcoreNotice}
        __excludeProps={['title', 'theme']}
        theme={theme}
        aria-label={undefined}
        aria-labelledby={titleId}
      >
        {leading && <SNoticeLeading>{leading}</SNoticeLeading>}
        <SNoticeContent>
          {header && <SNoticeHeader with-aside={hasAside}>{header}</SNoticeHeader>}
          <SNoticeBody with-aside={hasAside}>
            <SNoticeTitle id={titleId} m={0}>{title}</SNoticeTitle>
            <SNoticeText m={0}>{description}</SNoticeText>
          </SNoticeBody>
          <SNoticeActions>
            <SNoticeCtas>
              {beforeActions}
              <Action {...primaryCta} use='primary' size='m' disabled={disabled} aria-describedBy={trustLineId} />
              {secondaryCta && (<Action {...secondaryCta} use='secondary' size='m' />)}
            </SNoticeCtas>
            {secondaryCta && trustLine && <SNoticeDivider orientation='vertical' />}
            {trustLine && <TrustLine id={trustLineId} {...(typeof trustLine === 'object' ? trustLine : {})} />}
          </SNoticeActions>
          {seamlessPurchase && (
            <SSeamlessPurchaseNotice {...seamlessPurchase} theme='mint' />
          )}
        </SNoticeContent>
        {hasAside && <SNoticeAside>{aside}</SNoticeAside>}
      </SNotice>,
    );
  }
}

const NoticeBase = createComponent<NSLimitsNoticeBase.Component, typeof NoticeBaseRoot>(NoticeBaseRoot);

export default NoticeBase;
