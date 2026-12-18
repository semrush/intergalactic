import type { NSLimits } from '@semcore/limits';
import { SeamlessPurchaseNotice } from '@semcore/limits';
import { Box } from '@semcore/ui/base-components';
import React from 'react';

type Props = Pick<NSLimits.SeamlessPurchaseNotice.Props, 'price' | 'name' | 'processingDescription' | 'hideDescriptionTooltip'> & {
  state: NonNullable<NSLimits.SeamlessPurchaseNotice.Props['state']>;
  w?: number;
  _withLimitsProvider: boolean;
};

const Demo = (props: Props) => {
  const { price, name, state, processingDescription, hideDescriptionTooltip, w } = props;

  return (
    <Box p={3}>
      <Box w={w}>
        <SeamlessPurchaseNotice
          price={price}
          name={name}
          state={state}
          processingDescription={processingDescription}
          hideDescriptionTooltip={hideDescriptionTooltip}
        />
      </Box>
    </Box>
  );
};

export const defaultProps: Props = {
  price: '$100',
  name: 'SuperApp',
  state: 'default',
  w: 310,
  _withLimitsProvider: true,
};

Demo.defaultProps = defaultProps;

export default Demo;
