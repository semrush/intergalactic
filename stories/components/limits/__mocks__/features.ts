import type { NSLimits } from '@semcore/limits';

import type { Args } from '../../../utils/ArgsHelper';
import { ArgsHelper } from '../../../utils/ArgsHelper';

type FeaturesType = {
  features: Exclude<NSLimits.Overlay.Props['features'], undefined>;
  count: number;
};

export const defaults: FeaturesType = {
  features: [
    { description: 'requests/day', changes: [10, 3000] },
    { description: 'keywords to track/day', changes: [10, 500] },
    { description: 'backlink reports/day', changes: [10, 3000] },
    { description: 'pages to crawl/month', changes: [100, 100000] },
    { description: 'site audits/month', changes: [1, 40] },
    { description: 'projects', changes: [1, 25] },
    {
      description: 'competitors to compare side by side in the domain overview and keyword gap reports',
      changes: [1, 10],
    },
    { description: 'API units/month', changes: [0, 50000] },
  ],
  count: 4,
};

class Features extends ArgsHelper<'features', FeaturesType, NSLimits.Overlay.Props['features']> {
  public override readonly defaultShow = true;

  public override getProps(args: Args<FeaturesType, 'features'>): NSLimits.Overlay.Props['features'] {
    return args.features_features?.slice(0, args.features_count) ?? [];
  }

  protected extendedArgTypes(): Partial<Record<keyof Args<FeaturesType, 'features'>, any>> {
    return {
      features_features: { control: { type: 'object' } },
      features_count: { control: { type: 'number', min: 1, max: 8 } },
    };
  }
}

export const features = new Features('features', defaults);
