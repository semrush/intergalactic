import { FadeInOut } from '@semcore/base-components';
import { Component, Root, sstyled } from '@semcore/core';
import { callAllEventHandlers } from '@semcore/core/lib/utils/assignProps';
import canUseDOM from '@semcore/core/lib/utils/canUseDOM';
import uniqueIDEnhancement from '@semcore/core/lib/utils/uniqueID';
import { venn, normalizeSolution, scaleSolution, intersectionAreaPath } from '@upsetjs/venn.js';
import React from 'react';

import { SvgElement } from './component/SvgElement';
import createElement from './createElement';
import { ForecastGradient, PatternFill, StrokeMask } from './Pattern';
import style from './style/venn.shadow.css';
import Tooltip from './Tooltip';
import { getChartDefaultColorName } from './utils';

class VennRoot extends Component {
  static displayName = 'Venn';
  static style = style;

  static defaultProps = {
    orientation: Math.PI / 2,
    orientationOrder: (c1, c2) => c2.radius - c1.radius,
    duration: 500,
    minRadius: 6,
  };

  static enhance = [uniqueIDEnhancement()];

  virtualElement = canUseDOM() ? document.createElement('div') : {};

  generateGetBoundingClientRect(x = 0, y = 0) {
    return () => ({ width: 0, height: 0, top: y, right: x, bottom: y, left: x });
  }

  bindHandlerTooltip = (visible, props, tooltipProps) => ({ clientX, clientY }) => {
    const { eventEmitter, plotId } = this.asProps;

    eventEmitter.emit(`setTooltipPosition_${plotId}`, clientX, clientY);
    eventEmitter.emit(`setTooltipRenderingProps_${plotId}`, props, tooltipProps);
    eventEmitter.emit(`setTooltipVisible_${plotId}`, visible);
  };

  getVennData() {
    const { data, orientation, orientationOrder, size } = this.asProps;
    const [width, height] = size;
    const vennData = Object.entries(data).map(([dataKey, size]) => {
      const intersectionKeys = dataKey.split('/');

      const hasRemovedParts = intersectionKeys.some((key) => {
        return data[key] === undefined;
      });

      if (hasRemovedParts) {
        return null;
      }

      return {
        sets: intersectionKeys,
        size,
      };
    }).filter(Boolean);
    return scaleSolution(
      normalizeSolution(venn(vennData), orientation, orientationOrder),
      width,
      height,
      10,
    );
  }

  getTooltipProps() {
    return {
      uniqId: this.asProps.uid,
    };
  }

  getCircleProps(props, index) {
    const colorBackwardCapabilityOffset = 1;
    const color = props.color || getChartDefaultColorName(index + colorBackwardCapabilityOffset);
    const tooltipProps = {
      dataKey: props.dataKey,
      name: props.name,
      color,
      patterns: this.asProps.patterns,
    };

    return {
      duration: this.asProps.duration,
      data: this.vennData[props.dataKey],
      originalData: this.asProps.data[props.dataKey],
      onMouseMove: this.bindHandlerTooltip(true, props, tooltipProps),
      onMouseLeave: this.bindHandlerTooltip(false, props, tooltipProps),
      transparent: this.asProps.transparent,
      resolveColor: this.asProps.resolveColor,
      color,
      uid: `${this.asProps.uid}-${index}`,
      patterns: this.asProps.patterns,
      minRadius: this.asProps.minRadius,
      onClickCircleRoot: this.handlerOnClick(props.dataKey).bind(this),
    };
  }

  getIntersectionProps(props, index) {
    const { duration, transparent } = this.asProps;
    const dataKeys = props.dataKey.split('/');
    const tooltipProps = {
      dataKey: props.dataKey,
      name: props.name,
      color: props.color,
      duration: props.duration,
      transparent: props.transparent,
    };

    return {
      duration,
      delay: duration,
      uid: `${this.asProps.uid}-${index}`,
      data: Object.values(this.vennData).filter((d) => dataKeys.includes(d.setid)),
      originalData: this.asProps.data[props.dataKey],
      onMouseMove: this.bindHandlerTooltip(true, props, tooltipProps),
      onMouseLeave: this.bindHandlerTooltip(false, props, tooltipProps),
      transparent,
      resolveColor: this.asProps.resolveColor,
      onClickIntersectionRoot: this.handlerOnClick(props.dataKey).bind(this),
    };
  }

  renderElement = React.forwardRef((props, ref) => {
    return <FadeInOut aria-hidden ref={ref} tag='g' visible {...props} />;
  });

  handlerOnClick(dataKey) {
    return (e) => {
      e.stopPropagation();

      const { onClick } = this.asProps;

      if (!onClick) return;

      onClick(dataKey, e);
    };
  }

  render() {
    const Element = this.Element;
    this.asProps.dataHintsHandler.establishDataType('values-set');
    this.vennData = this.getVennData();

    return (
      <Element
        aria-hidden
        render={this.renderElement}
        childrenPosition='inside'
        vennData={this.vennData}
      />
    );
  }
}

function Circle({
  Element: SCircle,
  styles,
  color,
  resolveColor,
  data,
  duration,
  name,
  dataKey,
  dataHintsHandler,
  transparent,
  uid,
  patterns,
  minRadius,
  onClick,
  onClickCircleRoot,
}) {
  dataHintsHandler.describeValueEntity(dataKey, name);

  const SGradient = SvgElement;

  const radius = data.radius < minRadius ? minRadius : data.radius;
  if (data.radius === 0) return null;

  const colorValue = resolveColor(color);
  const radialGradientId = `${uid}_radial-gradient`;

  return (
    <>
      {sstyled(styles)(
        <>
          <defs>
            <SGradient tag='radialGradient' id={radialGradientId} cx='50%' cy='50%' r='50%'>
              <stop offset='0%' stopColor='#fff' />
              <stop offset='100%' stopColor={colorValue} />
            </SGradient>
          </defs>
          <circle
            aria-hidden
            pointerEvents='none'
            cx={data.x}
            cy={data.y}
            r={radius + 1}
            fill='none'
            stroke='#fff'
            strokeWidth={2}
          />
          <SCircle
            aria-hidden
            render='circle'
            color={colorValue}
            pattern={patterns ? `url(#${uid}-pattern)` : `url(#${radialGradientId})`}
            withPatterns={Boolean(patterns)}
            cx={data.x}
            cy={data.y}
            r={radius}
            transparent={transparent}
            use:duration={`${duration}ms`}
            onClickCapture={callAllEventHandlers(onClickCircleRoot, onClick)}
          />
        </>,
      )}
      {patterns && (
        <PatternFill
          id={`${uid}-pattern`}
          patternKey={color}
          color={resolveColor(color)}
          patterns={patterns}
        />
      )}
    </>
  );
}

function Intersection(props) {
  const {
    Element: SIntersection,
    styles,
    data,
    name,
    dataKey,
    dataHintsHandler,
    transparent,
    onClick,
    onClickIntersectionRoot,
    uid,
    color,
    resolveColor,
  } = props;
  dataHintsHandler.describeValueEntity(dataKey, name);

  const renderIntersection = React.useCallback(
    React.forwardRef((props, ref) => {
      return <FadeInOut aria-hidden ref={ref} tag='path' visible {...props} />;
    }),
    [props],
  );

  const colorValue = resolveColor(color);

  return sstyled(styles)(
    <>
      <SIntersection
        aria-hidden
        render={renderIntersection}
        d={intersectionAreaPath(data)}
        transparent={transparent}
        onClickCapture={callAllEventHandlers(onClickIntersectionRoot, onClick)}
        pattern={`url(#${uid}-forecast-gradient)`}
        mask={`url(#${uid}-forecast-mask)`}
      />
      <ForecastGradient id={`${uid}-forecast-gradient`} color={colorValue} />
      <StrokeMask id={`${uid}-forecast-mask`} color={colorValue} />
    </>,
  );
}

function VennTooltip(props) {
  const SVennTooltip = Root;
  return sstyled(props.styles)(<SVennTooltip render={Tooltip} excludeAnchorProps />);
};

/**
 * Venn
 *
 * {@link https://developer.semrush.com/intergalactic/data-display/venn-chart/venn-chart-api/|API} | {@link https://developer.semrush.com/intergalactic/data-display/venn-chart/venn-chart-code/|Examples}
 */
const Venn = createElement(VennRoot, {
  Circle,
  Intersection,
  Tooltip: [VennTooltip, Tooltip._______childrenComponents],
});

export default Venn;
