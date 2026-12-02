import { Flex, Box } from '@semcore/base-components';
import type { Intergalactic } from '@semcore/core';
import { sstyled, createBaseComponent } from '@semcore/core';
import { Text } from '@semcore/typography';
import React from 'react';

import styles from './steps.shadow.css';
import type { NSLimitsSteps } from './Steps.type';

function Item(props: NSLimitsSteps.Item.Props) {
  const { title, description, animated, secondary } = props;
  const SItem = Flex;
  const SSpot = Box;
  const SLine = Box;

  return sstyled(styles)(
    <SItem
      tag='li'
      gap={3}
    >
      <Flex direction='column' gap={2} alignItems='center' w={8}>
        <SSpot sh:animated={Boolean(animated)} sh:secondary={Boolean(secondary)} />
        {!secondary && (<SLine sh:animated={Boolean(animated)} />)}
      </Flex>
      <Box>
        <Text tag='p' size={200} bold mb={1} use='primary'>
          {title}
        </Text>
        <Text tag='p' size={200} use='secondary'>
          {description}
        </Text>
      </Box>
    </SItem>,
  );
};

function Steps(
  props: Intergalactic.InternalTypings.InferComponentProps<NSLimitsSteps.Component>,
  ref: React.Ref<HTMLDivElement>,
) {
  const { title, normal, current, selected } = props;
  const SWrap = Flex;

  return (
    <SWrap direction='column' gap={6}>
      <Text size={400} semibold={true}>
        {title}
      </Text>
      <Flex tag='ol' direction='column' gap={3} wMax='100%' p={0} m={0}>
        <Item
          title={current[0]}
          description={current[1]}
          animated={true}
        />
        <Item
          title={selected[0]}
          description={selected[1]}
        />
        <Item
          title={normal[0]}
          description={normal[1]}
          secondary={true}
        />
      </Flex>
    </SWrap>
  );
}
Steps.displyaName = 'Limits.Steps';

export default createBaseComponent<NSLimitsSteps.Component>(Steps);
