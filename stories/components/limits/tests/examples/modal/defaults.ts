import type { NSLimits } from '@semcore/limits';

export const steps = {
  title: 'How your free trial works',
  current: ['Today', 'Get instant access for $0'],
  selected: ['Day 1–6', 'Experience Semrush'],
  normal: ['Day 7', 'Get charged for the full subscription'],
} satisfies NSLimits.Modal.Props['advancedSteps'];

export const additionalLink = {
  additionalLink: { href: '#', text: 'Manage your subscription' },
} satisfies { additionalLink: NSLimits.Modal.Props['additionalLink'] };
