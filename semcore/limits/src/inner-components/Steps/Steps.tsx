import { Flex, Box } from '@semcore/base-components';
import type { Intergalactic } from '@semcore/core';
import { sstyled, createBaseComponent } from '@semcore/core';
import { Text } from '@semcore/typography';
import React from 'react';

import styles from './steps.shadow.css';
import type { NSLimitsSteps } from './Steps.type';

function Item(props: NSLimitsSteps.Item.Props) {
  const { title, description, animated } = props;
  const SItem = Flex;

  return sstyled(styles)(
    <SItem
      tag='li'
      gap={3}
      animated={animated}
    >
      <svg
        width='12'
        height='12'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        aria-hidden='true'
      >
        <circle cx='6' cy='6' r='6' />
      </svg>
      <Box mb={4}>
        <Text tag='p' size={200} bold mb={1}>
          {title}
        </Text>
        <Text tag='p' size={200}>
          {description}
        </Text>
      </Box>
    </SItem>,
  );
};

const displayName = 'Limits.Steps';

function Steps(
  props: Intergalactic.InternalTypings.InferComponentProps<NSLimitsSteps.Component>,
  ref: React.Ref<HTMLDivElement>,
) {
  const { title, normal, current, selected } = props;
  const SWrap = Box;

  return (
    <SWrap wMax='340px'>
      <Flex direction='column'>
        <Text size={400} mb={5}>
          {title}
        </Text>
        <Flex tag='ol' direction='column' gap={1} wMax='100%'>
          <Item
            title={current[0]}
            description={current[1]}
            animated={true}
          />
          <Item
            title={selected[0]}
            description={selected[1]}
            animated={true}
          />
          <Item
            title={normal[0]}
            description={normal[1]}
            animated={false}
          />
        </Flex>
      </Flex>
    </SWrap>
  );
}

export default createBaseComponent<NSLimitsSteps.Component>(Steps);
