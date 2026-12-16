import { extractUIName } from '@semcore/testing-utils/shared/extractUINameTree.ts';
import { cleanup, fireEvent, screen } from '@semcore/testing-utils/testing-library';
import { afterEach, beforeEach, describe, expect, test, vi } from '@semcore/testing-utils/vitest';
import React from 'react';

import { expectOnlyDisabledCtaIsBlocked, ignoreMissingTranslations, limitsRender } from './helpers';
import type { NSLimits } from '../src';
import { LimitsModal } from '../src';

const features = [
  { description: 'requests/day', changes: [10, 3000] as [number, number] },
  { description: 'keywords to track/day', count: 500 },
];

const basicCard = { title: 'Basic', price: { value: '$99', period: 'mo' }, items: [{ description: 'requests/day', count: 10 }] };
const guruCard = { title: 'Guru', price: '$200', theme: 'accent' as const, items: [{ description: 'requests/day', count: 3000 }] };
const actionCards: [NSLimits.TierCards.Card.ActionCard, NSLimits.TierCards.Card.ActionCard] = [
  { ...basicCard, cta: { text: 'Get Basic', action: () => {} } },
  { ...guruCard, cta: { text: 'Get Guru', action: () => {} } },
];

const modalProps = {
  visible: true,
  title: 'Title',
  description: 'Description',
  primaryCta: { text: 'Start free 7-day trial', action: () => {} },
  secondaryCta: { text: 'View demo', action: () => {} },
};

const steps = {
  title: 'How your free trial works',
  current: ['Today', 'Get instant access for $0'],
  selected: ['Day 1–6', 'Experience Semrush'],
  normal: ['Day 7', 'Get charged for the full subscription'],
} as const;

const getDialog = () => screen.getByRole('dialog');
const getActions = () => document.querySelector('[data-ui-name="Limits.Actions"]');

/** Decision table of the footer: the secondary CTA view. */
const secondaryCtaTable = [
  { name: 'action', secondaryCta: { text: 'View demo', action: () => {} }, tag: 'BUTTON', uiName: 'Button' },
  { name: 'href + link view', secondaryCta: { text: 'See plans', href: '#plans', viewType: 'link' as const }, tag: 'A', uiName: 'Link' },
  { name: 'href + button view', secondaryCta: { text: 'See plans', href: '#plans', viewType: 'button' as const }, tag: 'A', uiName: 'Button' },
] as const;

/** Decision table of the line under the CTAs: trust line, its details and the additional link, with the divider between them. */
const additionalActionsTable = [
  { trustLine: undefined, additionalLink: undefined, text: false, info: false, link: false, divider: false },
  { trustLine: true, additionalLink: undefined, text: true, info: false, link: false, divider: false },
  { trustLine: { description: 'Cancel in your profile' }, additionalLink: undefined, text: true, info: true, link: false, divider: false },
  { trustLine: undefined, additionalLink: { href: '#subscription', text: 'Manage your subscription' }, text: false, info: false, link: true, divider: false },
  { trustLine: true, additionalLink: { href: '#subscription', text: 'Manage your subscription' }, text: true, info: false, link: true, divider: true },
] as const;

describe('LimitsModal', () => {
  beforeEach(ignoreMissingTranslations);
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  test('Verify data-ui-name', () => {
    limitsRender(<LimitsModal {...modalProps} features={features} usage={{ value: 10, feature: 'Audit' }} trustLine={{ description: 'Details' }} />);

    expect(extractUIName(getDialog())).toMatchSnapshot();
  });

  test('Verify className, style, id and data-testid reach the dialog once', () => {
    limitsRender(
      <LimitsModal {...modalProps} features={features} className='custom-class' style={{ marginTop: '10px' }} id='custom-id' data-testid='modal' />,
    );
    const dialog = getDialog();

    expect(dialog).toHaveAttribute('data-ui-name', 'Limits.Modal');
    expect(dialog.classList.contains('custom-class')).toBe(true);
    expect(dialog).toHaveStyle('margin-top: 10px');
    expect(dialog).toHaveAttribute('id', 'custom-id');
    expect(dialog).toHaveAttribute('data-testid', 'modal');
    expect(document.querySelectorAll('#custom-id')).toHaveLength(1);
    expect(document.querySelectorAll('[data-testid="modal"]')).toHaveLength(1);
  });

  ([1, 2, 3, 4, 5] as const).forEach((headingLevel) => {
    test(`Verify headingLevel=${headingLevel}: title h${headingLevel}, tier names h${headingLevel + 1}`, () => {
      limitsRender(<LimitsModal {...modalProps} headingLevel={headingLevel} cards={[basicCard, guruCard]} />);

      expect(screen.getByRole('heading', { level: headingLevel, name: 'Title' })).toBeTruthy();
      expect(screen.getAllByRole('heading', { level: headingLevel + 1 }).map((heading) => heading.textContent)).toEqual(['Basic', 'Guru']);
    });
  });

  test('Verify title is h3 by default', () => {
    limitsRender(<LimitsModal {...modalProps} features={features} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Title' })).toBeTruthy();
  });

  test('Verify only the CTA with disabled is disabled and does not call its action', () => {
    expectOnlyDisabledCtaIsBlocked((primaryCta, secondaryCta) => limitsRender(<LimitsModal {...modalProps} features={features} primaryCta={primaryCta} secondaryCta={secondaryCta} />));
  });

  test('Verify a card CTA with disabled is disabled and does not call its action', () => {
    const basic = vi.fn();
    const guru = vi.fn();
    limitsRender(
      <LimitsModal
        {...modalProps}
        cards={[{ ...basicCard, cta: { text: 'Get Basic', action: basic, disabled: true } }, { ...guruCard, cta: { text: 'Get Guru', action: guru } }]}
      />,
    );

    expect(screen.getByRole('button', { name: 'Get Basic' })).toHaveProperty('disabled', true);
    expect(screen.getByRole('button', { name: 'Get Guru' })).toHaveProperty('disabled', false);
    fireEvent.click(screen.getByRole('button', { name: 'Get Basic' }));
    fireEvent.click(screen.getByRole('button', { name: 'Get Guru' }));
    expect(basic).not.toHaveBeenCalled();
    expect(guru).toHaveBeenCalledTimes(1);
  });

  test('Verify list modal renders the list and the footer CTAs', () => {
    limitsRender(<LimitsModal {...modalProps} features={features} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Start free 7-day trial' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'View demo' })).toBeTruthy();
  });

  test('Verify info cards have no CTA and the footer CTAs are rendered', () => {
    limitsRender(<LimitsModal {...modalProps} cards={[basicCard, guruCard]} />);

    expect(screen.getAllByRole('group').every((card) => card.querySelector('a, button') === null)).toBe(true);
    expect(getActions()).not.toBeNull();
  });

  test('Verify action cards have their own CTAs and no footer', () => {
    limitsRender(<LimitsModal visible title='Title' description='Description' cards={actionCards} />);

    expect(screen.getByRole('button', { name: 'Get Basic' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Get Guru' })).toBeTruthy();
    expect(getActions()).toBeNull();
  });

  test('Verify each tier card is a group named by the tier', () => {
    limitsRender(<LimitsModal {...modalProps} cards={[basicCard, guruCard]} />);

    expect(screen.getAllByRole('group', { name: 'Basic' })).toHaveLength(1);
    expect(screen.getAllByRole('group', { name: 'Guru' })).toHaveLength(1);
  });

  test('Verify usage meter is rendered only with the usage prop', () => {
    const { rerender } = limitsRender(<LimitsModal {...modalProps} features={features} />);

    expect(screen.queryByRole('meter')).toBeNull();

    relimitsRender(<LimitsModal {...modalProps} features={features} usage={{ value: 10, max: 100, feature: 'Audit' }} />);
    expect(screen.queryByRole('meter')).not.toBeNull();
  });

  test('Verify advancedSteps renders the steps with their texts', () => {
    limitsRender(<LimitsModal {...modalProps} features={features} advancedSteps={steps} />);
    const stepsRoot = document.querySelector('[data-ui-name="Limits.Steps"]')!;

    expect(stepsRoot).not.toBeNull();
    expect(stepsRoot.textContent).toContain('How your free trial works');
    expect(stepsRoot.textContent).toContain('Get charged for the full subscription');
  });

  ([1, 2, 3, 4, 5] as const).forEach((headingLevel) => {
    test(`Verify headingLevel=${headingLevel}: steps title h${headingLevel + 1} names the steps section`, () => {
      limitsRender(<LimitsModal {...modalProps} headingLevel={headingLevel} features={features} advancedSteps={steps} />);
      const stepsTitle = screen.getByRole('heading', { level: headingLevel + 1, name: 'How your free trial works' });

      expect(document.querySelector('[data-ui-name="Limits.Steps"]')).toHaveAttribute('aria-labelledby', stepsTitle.id);
    });
  });

  test('Verify advancedImage and advancedCustom render their content', () => {
    const { rerender } = limitsRender(<LimitsModal {...modalProps} features={features} advancedImage={<img alt='Report preview' src='' />} />);

    expect(screen.getByRole('img', { name: 'Report preview' })).toBeTruthy();

    relimitsRender(<LimitsModal {...modalProps} features={features} advancedCustom={<span>Custom message</span>} />);
    expect(screen.getByText('Custom message')).toBeTruthy();
  });

  additionalActionsTable.forEach(({ trustLine, additionalLink, text, info, link, divider }) => {
    test(`Verify line under the CTAs for trustLine=${JSON.stringify(trustLine)}, additionalLink=${Boolean(additionalLink)}`, () => {
      limitsRender(<LimitsModal {...modalProps} features={features} trustLine={trustLine} additionalLink={additionalLink} />);
      const actionsArea = getActions()!.parentElement!;

      expect(screen.queryByText('Cancel anytime') !== null).toBe(text);
      expect(document.querySelector('[data-ui-name="Limits.TrustLine"] button') !== null).toBe(info);
      expect(screen.queryByRole('link', { name: 'Manage your subscription' })?.getAttribute('href') ?? null).toBe(link ? '#subscription' : null);
      expect(actionsArea.querySelector('[data-ui-name="Divider"]') !== null).toBe(divider);
    });
  });

  secondaryCtaTable.forEach(({ name, secondaryCta, tag, uiName }) => {
    test(`Verify secondary CTA with ${name} is ${uiName} <${tag.toLowerCase()}>`, () => {
      limitsRender(<LimitsModal {...modalProps} features={features} secondaryCta={secondaryCta} />);
      const cta = screen.getByText(secondaryCta.text).closest('a, button')!;

      expect(cta.tagName).toBe(tag);
      expect(cta).toHaveAttribute('data-ui-name', uiName);
    });
  });

  test('Verify footer and card CTAs call their own actions', () => {
    const primary = vi.fn();
    const secondary = vi.fn();
    const basic = vi.fn();
    const guru = vi.fn();
    const { unmount } = limitsRender(
      <LimitsModal {...modalProps} features={features} primaryCta={{ text: 'Primary', action: primary }} secondaryCta={{ text: 'Secondary', action: secondary }} />,
    );

    fireEvent.click(screen.getByText('Primary'));
    fireEvent.click(screen.getByText('Secondary'));
    expect(primary).toHaveBeenCalledTimes(1);
    expect(secondary).toHaveBeenCalledTimes(1);
    unmount();

    limitsRender(
      <LimitsModal
        visible
        title='Title'
        description='Description'
        cards={[{ ...basicCard, cta: { text: 'Get Basic', action: basic } }, { ...guruCard, cta: { text: 'Get Guru', action: guru } }]}
      />,
    );

    fireEvent.click(screen.getByText('Get Guru'));
    expect(guru).toHaveBeenCalledTimes(1);
    expect(basic).not.toHaveBeenCalled();
  });

  test('Verify seamless purchase goes after the footer CTAs', () => {
    limitsRender(<LimitsModal {...modalProps} features={features} seamlessPurchase={{ price: '$100', name: 'SuperApp' }} />);
    const notice = document.querySelector('[data-ui-name="Limits.SeamlessPurchaseNotice"]')!;

    expect(notice).not.toBeNull();
    expect(getActions()!.compareDocumentPosition(notice) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  test('Verify description with a paragraph is rendered in a block element', () => {
    limitsRender(<LimitsModal {...modalProps} features={features} description={<p>Paragraph</p>} />);

    expect(screen.getByText('Paragraph').parentElement?.tagName).toBe('DIV');
  });
});
