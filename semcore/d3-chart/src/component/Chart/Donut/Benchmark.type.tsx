import type { Intergalactic } from '@semcore/core';

export type BenchmarkProps = {
  /** A percent value from 0 to 100 */
  value: number;
  /** Theme of benchmark */
  theme: 'default' | 'accent';
  /** Inner radius for donut */
  innerRadius?: number;
  /** Creates a semi-donut chart when enabled */
  halfSize: boolean;
  /** Plot size */
  size: [number, number];
};

export type BenchmarkComponent = Intergalactic.Component<'path', BenchmarkProps>;
