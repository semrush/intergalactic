import type { NSLimits } from '@semcore/limits';
import { fn } from 'storybook/test';

import type { Args } from '../../../utils/ArgsHelper';
import { ArgsHelper } from '../../../utils/ArgsHelper';

export type ActionsProps = {
  primaryCtaText: string;
  primaryViewType: 'buttonLink' | 'button';
  secondaryCtaText: string;
  secondaryViewType: 'buttonLink' | 'link' | 'button' | 'none';
};

type ResultActionProps = {
  primaryCta: Exclude<NSLimits.Overlay.Props['primaryCta'], undefined>;
  secondaryCta: Exclude<NSLimits.Overlay.Props['secondaryCta'], undefined>;
};

/** Notice, DemoReportNotice, DropdownContent, DropdownNotice: the secondary CTA is optional. */
type OptionalSecondaryActionProps = Pick<ResultActionProps, 'primaryCta'> & Partial<Pick<ResultActionProps, 'secondaryCta'>>;

const defaults: ActionsProps = {
  primaryCtaText: 'Start free 7-day trial',
  primaryViewType: 'button',
  secondaryCtaText: 'View demo',
  secondaryViewType: 'button',
};

class Actions<R extends OptionalSecondaryActionProps = ResultActionProps> extends ArgsHelper<'actions', ActionsProps, R> {
  public override readonly defaultShow = true;

  public override getProps(args: Args<ActionsProps, 'actions'>): R {
    let primaryCta: NSLimits.Actions.BaseCta = { text: args.actions_primaryCtaText, action: fn() };

    if (args.actions_primaryViewType === 'buttonLink') {
      primaryCta = { text: args.actions_primaryCtaText, viewType: 'button', href: '#' };
    }

    let secondaryCta: NSLimits.Actions.BaseCta = { text: args.actions_secondaryCtaText, action: fn() };

    if (args.actions_secondaryViewType === 'link') {
      secondaryCta = { text: args.actions_secondaryCtaText, viewType: 'link', href: '#' };
    } else if (args.actions_secondaryViewType === 'buttonLink') {
      secondaryCta = { text: args.actions_secondaryCtaText, viewType: 'button', href: '#' };
    }

    return {
      primaryCta,
      secondaryCta,
    } as R;
  }

  protected extendedArgTypes(): Partial<Record<keyof Args<ActionsProps, 'actions'>, any>> {
    return {
      actions_secondaryViewType: {
        control: { type: 'select' },
        options: ['button', 'link', 'buttonLink'],
      },
      actions_primaryViewType: {
        control: { type: 'select' },
        options: ['button', 'buttonLink'],
      },
    };
  }
}
class ActionsOptionalSecondary extends Actions<OptionalSecondaryActionProps> {
  public override getProps(args: Args<ActionsProps, 'actions'>): OptionalSecondaryActionProps {
    const { primaryCta, secondaryCta } = super.getProps(args);

    return args.actions_secondaryViewType === 'none' ? { primaryCta } : { primaryCta, secondaryCta };
  }

  protected override extendedArgTypes(): Partial<Record<keyof Args<ActionsProps, 'actions'>, any>> {
    const types = super.extendedArgTypes();

    return {
      ...types,
      actions_secondaryViewType: { ...types.actions_secondaryViewType, options: ['none', 'button', 'link', 'buttonLink'] },
    };
  }
}

export const actions = new Actions('actions', defaults);
export const actionsOptionalSecondary = new ActionsOptionalSecondary('actions', defaults);
