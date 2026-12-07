import type { NSLimits } from '@semcore/limits';
import { fn } from 'storybook/test';

import type { Args } from '../../../utils/ArgsHelper';
import { ArgsHelper } from '../../../utils/ArgsHelper';

export type ActionsProps = {
  primaryCtaText: string;
  secondaryCtaText: string;
  secondaryViewType: 'buttonLink' | 'link' | 'button';
};

type ResultActionProps = {
  primaryCta: Exclude<NSLimits.Overlay.Props['primaryCta'], undefined>;
  secondaryCta: Exclude<NSLimits.Overlay.Props['secondaryCta'], undefined>;
};

const defaults: ActionsProps = {
  primaryCtaText: 'Start free 7-day trial',
  secondaryCtaText: 'View demo',
  secondaryViewType: 'button',
};

class Actions extends ArgsHelper<'actions', ActionsProps, ResultActionProps> {
  public override readonly defaultShow = true;

  public override getProps(args: Args<ActionsProps, 'actions'>): ResultActionProps {
    if (args.actions_secondaryViewType === 'link') {
      return {
        primaryCta: { text: args.actions_primaryCtaText, action: fn() },
        secondaryCta: {
          text: args.actions_secondaryCtaText,
          viewType: 'link',
          href: '#',
        },
      };
    }

    if (args.actions_secondaryViewType === 'buttonLink') {
      return {
        primaryCta: { text: args.actions_primaryCtaText, action: fn() },
        secondaryCta: {
          text: args.actions_secondaryCtaText,
          viewType: 'button',
          href: '#',
        },
      };
    }

    return {
      primaryCta: { text: args.actions_primaryCtaText, action: fn() },
      secondaryCta: { text: args.actions_secondaryCtaText, action: fn() },
    };
  }

  protected extendedArgTypes(): Partial<Record<keyof Args<ActionsProps, 'actions'>, any>> {
    return {
      actions_secondaryViewType: {
        control: { type: 'select' },
        options: ['button', 'link', 'buttonLink'],
      },
    };
  }
}

export const actions = new Actions('actions', defaults);
