import { fn } from 'storybook/test';

export const actions = {
  primaryCta: { text: 'Start free 7-day trial', action: fn() },
  secondaryCta: { text: 'View demo', action: fn() },
};

export const defaults = {
  title: 'Title',
  description: 'Description, refer to the UX Copy page for the guidelines',
  locale: 'en',
};

const trustLineOptions = {
  none: undefined,
  true: true,
  withDescription: { description: 'trustLineDescription' },
};

export const trustLine = {
  argType: {
    trustLine: {
      control: { type: 'select' },
      options: Object.keys(trustLineOptions),
      mapping: trustLineOptions,
    },
  },
  args: {
    trustLine: 'true',
  },
} as const;

export const features = {
  features: [
    { description: 'requests/day', changes: [10, 3000] },
    { description: 'keywords to track/day', changes: [10, 500] },
    { description: 'backlink reports/day', changes: [10, 3000] },
    { description: 'pages to crawl/month', changes: [100, 100000] },
  ],
};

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
