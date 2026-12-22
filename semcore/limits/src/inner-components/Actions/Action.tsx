import Button from '@semcore/button';
import type { Intergalactic } from '@semcore/core';
import { createBaseComponent } from '@semcore/core';
import Link from '@semcore/link';
import React from 'react';

import type { NSLimitsActions } from './Actions.type';

function ActionRoot(
  props: Intergalactic.InternalTypings.InferComponentProps<NSLimitsActions.Action.Component>,
  ref: React.Ref<any>,
) {
  const { href, size, text, action, viewType, use, mt, disabled, 'aria-describedby': ariaDescribedby } = props;

  return href !== undefined
    ? (viewType === 'button'
        ? (
            <Button
              ref={ref}
              tag='a'
              href={href}
              use={use}
              size={size}
              mt={mt}
              w='fit-content'
              target='_blank'
              disabled={disabled}
              aria-describedby={use === 'primary' ? ariaDescribedby : undefined}
            >
              {text}
            </Button>
          )
        : (
            <Link
              ref={ref}
              href={href}
              size={size === 'l' ? 300 : 200}
              mt={mt}
              mx={size === 'l' ? '6px' : '4px'}
              w='fit-content'
              target='_blank'
              disabled={disabled}
              aria-describedby={use === 'primary' ? ariaDescribedby : undefined}
            >
              {text}
            </Link>
          )
      )
    : (
        <Button
          ref={ref}
          onClick={action}
          use={use}
          size={size}
          mt={mt}
          disabled={disabled}
          aria-describedby={use === 'primary' ? ariaDescribedby : undefined}
        >
          {text}
        </Button>
      )
  ;
}

export default createBaseComponent<NSLimitsActions.Action.Component>(ActionRoot);
