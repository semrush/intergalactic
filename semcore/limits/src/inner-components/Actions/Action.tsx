import Button from '@semcore/button';
import type { Intergalactic } from '@semcore/core';
import { createBaseComponent } from '@semcore/core';
import Link from '@semcore/link';
import React from 'react';

import type { NSLimitsActions } from './Actions.type';

function ActionRoot(
  props: Intergalactic.InternalTypings.InferComponentProps<NSLimitsActions.ActionComponent>,
) {
  const { href, size, text, action, viewType, use } = props;

  return href !== undefined
    ? (viewType === 'button'
        ? <Button tag='a' href={href} use={use} size={size} mt='auto' w='fit-content'>{text}</Button>
        : <Link href={href} size={size === 'l' ? 300 : 200} mt='auto' w='fit-content'>{text}</Link>
      )
    : <Button onClick={action} use={use} size={size} mt='auto'>{text}</Button>
  ;
}

export default createBaseComponent<NSLimitsActions.ActionComponent>(ActionRoot);
