export type ShadowModifierKey = `sh:${string}`;

export type IStyledProps = {
  styles?: React.DetailedHTMLProps<React.StyleHTMLAttributes<HTMLStyleElement>, HTMLStyleElement>;
};

/** @ts-ignore */
export { styled, use, css } from './reshadow-core';

export { sstyled } from './sstyled';
