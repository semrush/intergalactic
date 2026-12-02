import type { NSLimits } from '@semcore/limits';

export const items = {
  requests: { changes: [10, 3000], text: 'requests/day' },
  keywords: { changes: [10, 500], text: 'keywords to track/day' },
  backlinks: { changes: [10, 3000], text: 'backlink reports/day' },
  pages: { changes: [100, 100000], text: 'pages to crawl/month' },
} satisfies Record<string, NSLimits.Modal.ListModal['items'][number]>;

export const defaults = {
  title: 'Title',
  description: 'Description, refer to the UX Copy page for the guidelines',
  ...items,
};

export function getItems() {
  return [
    defaults.requests,
    defaults.keywords,
    defaults.backlinks,
    defaults.pages,
  ];
}

export const actions = {
  primaryLabel: 'Start free 7-day trial',
  secondaryLabel: 'View demo',
};

export const cards = {
  basicTitle: 'Basic',
  basicPrice: '$99/mo',
  basicLabel: 'Get Basic',
  guruTitle: 'Guru',
  guruPrice: '$200/mo',
  guruLabel: 'Start free 7-day trial',
};

export const steps = {
  title: 'How your free trial works',
  current: ['Today', 'Get instant access for $0'],
  selected: ['Day 1–6', 'Experience Semrush'],
  normal: ['Day 7', 'Get charged for the full subscription'],
} satisfies NSLimits.Modal.Props['advancedSteps'];
