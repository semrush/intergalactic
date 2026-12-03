import type { NSLimits } from '@semcore/limits';
import { fn } from 'storybook/test';

export const actions = {
  primaryCta: { text: 'Start free 7-day trial', action: fn() },
  secondaryCta: { text: 'View demo', action: fn() },
};

export const defaults = {
  title: 'Title',
  description: 'Description, refer to the UX Copy page for the guidelines',
  headingLevel: 3,
  locale: 'en',
  trustLine: true,
  ...actions,
} satisfies Omit<NSLimits.Overlay.Props, 'features' | 'cards'>;

export const features = {
  features: [
    { description: 'requests/day', changes: [10, 3000] },
    { description: 'keywords to track/day', changes: [10, 500] },
    { description: 'backlink reports/day', changes: [10, 3000] },
    { description: 'pages to crawl/month', changes: [100, 100000] },
  ],
} satisfies Pick<NSLimits.Overlay.Props, 'features'>;

export const cards = {
  basicCard: {
    title: 'Basic',
    price: { value: '$99', period: 'mo' },
    items: features.features.map((fItem) => {
      return { count: fItem.changes[0], description: fItem.description };
    }),
  },
  guruCard: {
    title: 'Guru',
    price: '$200/mo',
    theme: 'accent' as const,
    promoLabel: 'Best for you',
    items: features.features.map((fItem) => {
      return { count: fItem.changes[1], description: fItem.description };
    }),
  },
};

export const cardActions = {
  basicCta: { text: 'Get Basic', action: fn() },
  guruCta: { text: 'Start free 7-day trial', action: fn() },
};
