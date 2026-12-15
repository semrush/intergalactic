import { Flex } from '@semcore/base-components';
import { ButtonLink } from '@semcore/button';
import type { Intergalactic } from '@semcore/core';
import { createBaseComponent } from '@semcore/core';
import InfoM from '@semcore/icon/Info/m';
import Skeleton from '@semcore/skeleton';
import { DescriptionTooltip } from '@semcore/tooltip';
import { Text } from '@semcore/typography';
import React, { useContext } from 'react';

import type { NSLimitsTrustLine } from './TrustLine.type';
import { Context } from '../../components/Context/Context';

const displayName = 'Limits.TrustLine';

function TrustLine(
  props: Intergalactic.InternalTypings.InferComponentProps<NSLimitsTrustLine.Component>,
  ref: React.Ref<HTMLDivElement>,
) {
  const { description } = props;
  const limitsProvider = useContext(Context);
  const getI18nText = limitsProvider?.getI18nText;

  if (!getI18nText) {
    return (
      <Flex ref={ref} gap={1} data-ui-name={displayName}>
        <Skeleton h={20}>
          <Skeleton.Text y={6} />
        </Skeleton>
      </Flex>
    );
  }

  return (
    <Flex ref={ref} gap={1} data-ui-name={displayName}>
      <Text use='secondary' size={200}>{getI18nText('cancelAnytime')}</Text>
      {Boolean(description) && (
        <DescriptionTooltip placement='right'>
          <DescriptionTooltip.Trigger
            tag={ButtonLink}
            addonLeft={InfoM}
            color='icon-secondary-neutral'
            aria-label={getI18nText('cancelAnytimeDetails')}
          />
          <DescriptionTooltip.Popper aria-label={getI18nText('cancelAnytimeDetails')}>
            {description}
          </DescriptionTooltip.Popper>
        </DescriptionTooltip>
      )}
    </Flex>
  );
}

export default createBaseComponent<NSLimitsTrustLine.Component>(TrustLine);
