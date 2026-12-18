import type { NSLimits } from '@semcore/limits';
import { fn } from 'storybook/test';

import type { Args } from '../../../utils/ArgsHelper';
import { ArgsHelper } from '../../../utils/ArgsHelper';

export type ActionsProps = {
  primaryCtaText: string;
  primaryViewType: 'buttonLink' | 'button';
  primaryDisabled: boolean;
  secondaryCtaText: string;
  secondaryViewType: 'buttonLink' | 'link' | 'button' | 'none';
  secondaryDisabled: boolean;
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
  primaryDisabled: false,
  secondaryCtaText: 'View demo',
  secondaryViewType: 'button',
  secondaryDisabled: false,
};

function createCta(text: string, disabled: boolean, viewType: ActionsProps['secondaryViewType']): NSLimits.Actions.BaseCta {
  if (viewType === 'link' || viewType === 'buttonLink') {
    return { text, disabled, href: '#', viewType: viewType === 'link' ? 'link' : 'button' };
  }

  return { text, disabled, action: fn() };
}

class Actions<R extends OptionalSecondaryActionProps = ResultActionProps> extends ArgsHelper<'actions', ActionsProps, R> {
  public override readonly defaultShow = true;

  public override getProps(args: Args<ActionsProps, 'actions'>): R {
    const primaryCta = createCta(args.actions_primaryCtaText, args.actions_primaryDisabled, args.actions_primaryViewType);
    const secondaryCta = createCta(args.actions_secondaryCtaText, args.actions_secondaryDisabled, args.actions_secondaryViewType);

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
