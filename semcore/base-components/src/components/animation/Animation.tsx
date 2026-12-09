import type { Intergalactic } from '@semcore/core';
import { createComponent, sstyled, Root, Component } from '@semcore/core';
import contextEnhance from '@semcore/core/lib/utils/enhances/contextEnhance';
import React from 'react';

import { Box } from '../flex-box';
import type { NSAnimation } from './Animation.types';
import style from './style/animate.shadow.css';

function propToArray(prop: any) {
  return Array.isArray(prop) ? prop : [prop, prop];
}

const makeAnimationContextValue = () => {
  const context: NSAnimation.Ctx = {
    onAnimationStartSubscribers: [],
    onAnimationStart: (callback) => {
      context.onAnimationStartSubscribers.push(callback);
      return () => context.onAnimationStartSubscribers.filter((cb) => cb !== callback);
    },
    onAnimationEndSubscribers: [],
    onAnimationEnd: (callback) => {
      context.onAnimationEndSubscribers.push(callback);
      return () => context.onAnimationEndSubscribers.filter((cb) => cb !== callback);
    },
  };
  return context;
};
export const animationContext = React.createContext<NSAnimation.Ctx | null>(null);

class Animation extends Component<
  Intergalactic.InternalTypings.InferComponentProps<NSAnimation.Component>,
  typeof Animation.enhance,
  {},
  { parentAnimationContext: NSAnimation.Ctx },
  NSAnimation.State,
  NSAnimation.DefaultProps
> {
  static displayName = 'Animation';
  static style = style;
  static defaultProps: NSAnimation.DefaultProps = {
    visible: false,
    duration: 0,
    delay: 0,
    keyframes: ['', ''],
    initialAnimation: false,
    timingFunction: 'ease-out',
    animationsDisabled: false,
  };

  static enhance = [contextEnhance(animationContext, 'parentAnimationContext')];

  static getDerivedStateFromProps(props: NSAnimation.Props, state: NSAnimation.State) {
    const wasInvisible = state.wasInvisible || !props.visible;
    if (props.visible || props.preserveNode || state.wasInvisible !== wasInvisible) {
      return { render: true, wasInvisible };
    }

    return null;
  }

  state: NSAnimation.State = {
    render: this.props.visible || this.props.preserveNode,
    wasInvisible: !this.props.visible,
  };

  animationContext = makeAnimationContextValue();
  fallbackTimer: ReturnType<typeof setTimeout> | null = null;

  onAnimationStart = (event: React.AnimationEvent) => {
    if (event.target !== event.currentTarget) return;

    const { animationsDisabled, parentAnimationContext } = this.asProps;
    const duration = animationsDisabled ? [0, 0] : propToArray(this.asProps.duration);
    const animationContext = parentAnimationContext ?? this.animationContext;
    animationContext.onAnimationStartSubscribers.forEach((callback) => callback(duration[0]));
  };

  onAnimationEnd = (event: React.AnimationEvent) => {
    if (event.target !== event.currentTarget) return;

    if (this.fallbackTimer === null) return;
    this.clearFallbackTimer();

    this.handleAnimationEnd();
  };

  clearFallbackTimer = () => {
    if (this.fallbackTimer !== null) {
      clearTimeout(this.fallbackTimer);
      this.fallbackTimer = null;
    }
  };

  handleAnimationEnd = () => {
    if (!this.asProps.visible && !this.props.preserveNode) {
      this.setState({ render: false });
    }
    const { parentAnimationContext } = this.asProps;
    const animationContext = parentAnimationContext ?? this.animationContext;
    animationContext.onAnimationEndSubscribers.forEach((callback) => callback());
  };

  animationEventFallback = () => {
    this.clearFallbackTimer();

    if (!this.state.render) return;

    const { animationsDisabled, visible } = this.asProps;

    const delayArr = animationsDisabled ? [0, 0] : propToArray(this.asProps.delay);
    const durationArr = propToArray(this.asProps.duration);
    const delay = visible ? delayArr[0] : delayArr[1];
    const duration = animationsDisabled
      ? 0
      : visible ? durationArr[0] + 100 : durationArr[1] + 100;

    this.fallbackTimer = setTimeout(() => {
      this.fallbackTimer = null;
      this.handleAnimationEnd();
    }, duration + delay);
  };

  componentDidMount() {
    this.animationEventFallback();
  }

  componentWillUnmount() {
    this.clearFallbackTimer();
  }

  componentDidUpdate(prevProps: typeof this.asProps, prevState: typeof this.state) {
    if (prevProps.visible !== this.props.visible || prevState.render !== this.state.render) {
      this.animationEventFallback();
    }
  }

  render() {
    const SAnimation = Root;
    const {
      styles,
      keyframes,
      initialAnimation,
      timingFunction,
      animationsDisabled,
      parentAnimationContext,
    } = this.asProps;
    const animationContextValue = parentAnimationContext ?? this.animationContext;
    const duration = animationsDisabled ? [0, 0] : propToArray(this.asProps.duration);
    const delay = animationsDisabled ? [0, 0] : propToArray(this.asProps.delay);
    const { render, wasInvisible } = this.state;

    if (!render) return null;

    return (
      <animationContext.Provider value={animationContextValue}>
        {sstyled(styles)(
          <SAnimation
            render={Box}
            onAnimationStart={this.onAnimationStart}
            onAnimationEnd={this.onAnimationEnd}
            durationInitialize={`${duration[0]}ms`}
            durationFinalize={`${duration[1]}ms`}
            delayInitialize={`${delay[0]}ms`}
            delayFinalize={`${delay[1]}ms`}
            timingFunction={timingFunction}
            keyframesInitialize={
              wasInvisible || initialAnimation ? keyframes[0] : 'totally-no-animations'
            }
            keyframesFinalize={keyframes[1]}
          />,
        )}
      </animationContext.Provider>
    );
  }
}

export default createComponent<NSAnimation.Component, typeof Animation>(Animation);
