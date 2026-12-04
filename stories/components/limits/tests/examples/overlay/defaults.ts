import type { NSLimits } from '@semcore/limits';
import { fn } from 'storybook/test';

export const actions = {
  primaryCta: { text: 'Start free 7-day trial', action: fn() },
  secondaryCta: { text: 'View demo', action: fn() },
};

export const overlayExtended = {
  headingLevel: 3,
} satisfies Pick<NSLimits.Overlay.Props, 'headingLevel'>;

export const defaults = {
  title: 'Title',
  description: 'Description, refer to the UX Copy page for the guidelines',
  headingLevel: 3,
  locale: 'en',
  trustLine: true,
  ...actions,
} satisfies Omit<NSLimits.Overlay.Props, 'features' | 'cards'>;

/** Optional parts of the footer: the secondary CTA view and the tooltip of the trust line. */
export const footerOptions = {
  secondaryCtaView: 'button' as 'button' | 'link',
  trustLineDescription: '',
};

export const getSecondaryCta = (view: 'button' | 'link', cta: { text: string; action: (event: React.SyntheticEvent) => void }) =>
  view === 'link' ? { text: 'See plans', href: '#plans', viewType: 'link' as const } : cta;

export const getTrustLine = (trustLine: boolean, description: string) =>
  trustLine && description ? { description } : trustLine;

export const features = {
  features: [
    { description: 'requests/day', changes: [10, 3000] },
    { description: 'keywords to track/day', changes: [10, 500] },
    { description: 'backlink reports/day', changes: [10, 3000] },
    { description: 'pages to crawl/month', changes: [100, 100000] },
    { description: 'site audits/month', changes: [1, 40] },
    { description: 'projects', changes: [1, 25] },
    { description: 'competitors to compare side by side in the domain overview and keyword gap reports', changes: [1, 10] },
    { description: 'API units/month', changes: [0, 50000] },
  ],
} satisfies Pick<NSLimits.Overlay.Props, 'features'>;

/**
 * Number of list items (1–8; the 7th item has a long text) and the stand width.
 * Without `w` the overlay fills the story decorator; with `w` it is rendered in a stand of that width, as in Figma (800 or 360).
 */
export const layoutOptions = {
  itemsCount: 4,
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
    price: { value: '$200', period: 'mo' },
    theme: 'accent' as const,
    promoLabel: 'Best for you',
    items: features.features.map((fItem) => {
      return { count: fItem.changes[1], description: fItem.description };
    }),
  },
};

/** Number of tier cards (Figma allows one or two) and their promo labels; an empty label is not shown. */
export const cardsOptions = {
  cardsCount: 2 as 1 | 2,
  basicPromoLabel: 'Billed today',
  guruPromoLabel: 'Best for you',
};

export const cardActions = {
  basicCta: { text: 'Get Basic', action: fn() },
  guruCta: { text: 'Start free 7-day trial', action: fn() },
};
