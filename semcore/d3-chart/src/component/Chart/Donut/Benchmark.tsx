import { Component, sstyled } from '@semcore/core';
import React from 'react';

import style from './benchmark.shadow.css';
import type { BenchmarkProps } from './Benchmark.type';
import createElement from '../../../createElement';
import { SvgElement } from '../../SvgElement';

class BenchmarkComponent extends Component<BenchmarkProps> {
  static displayName = 'Benchmark';
  static style = style;

  private donutThickness = 12;

  Element!: React.FC<{ children?: React.ReactNode; render: string } & { [key: string]: any }>;

  getInnerRadius() {
    const { size, halfSize, innerRadius } = this.asProps;

    if (innerRadius) {
      return innerRadius;
    }

    const [width, height] = size;
    const minORmax = halfSize ? Math.max : Math.min;
    const radius = minORmax(width, height) / 2;
    return Math.max(radius - this.donutThickness, 0);
  }

  render() {
    const SBenchmark = this.Element;

    const { styles, value, theme, halfSize } = this.asProps;

    return sstyled(styles)(
      <>
        <SBenchmark render='g' innerRadius={this.getInnerRadius()} value={value} theme={theme} halfSize={halfSize.toString()}>
          <line x1='0' y1='5' x2='20' y2='5' strokeWidth='4px' />
          <line x1='0' y1='5' x2='15' y2='5' strokeDasharray='2px 2px' strokeWidth='2px' />
          <path d='M6.47 0.956249C7.13605 0.539969 8 1.01881 8 1.80425V8.19575C8 8.98119 7.13605 9.46003 6.47 9.04375L1.3568 5.848C0.730128 5.45633 0.730129 4.54367 1.3568 4.152L6.47 0.956249Z' />
        </SBenchmark>
      </>,
    );
  }
}

export const Benchmark = createElement(BenchmarkComponent) as BenchmarkComponent;
