import { extractUIName } from '@semcore/testing-utils/shared/extractUINameTree.ts';
import { cleanup, fireEvent, render } from '@semcore/testing-utils/testing-library';
import { afterEach, beforeEach, describe, expect, test, vi } from '@semcore/testing-utils/vitest';
import React from 'react';

import { expectOnlyDisabledCtaIsBlocked, ignoreMissingTranslations } from './helpers';
import { LimitsOverlay } from '../src';

const features = [
  { description: 'requests/day', changes: [10, 3000] as [number, number] },
  { description: 'keywords to track/day', count: 500 },
  { description: 'API access' },
];

const basicCard = { title: 'Basic', price: { value: '$99', period: 'mo' }, items: [{ description: 'requests/day', count: 10 }] };
const guruCard = { title: 'Guru', price: '$200', theme: 'accent' as const, items: [{ description: 'requests/day', count: 3000 }] };

const overlayProps = {
  title: 'Title',
  description: 'Description',
  primaryCta: { text: 'Start free 7-day trial', action: () => {} },
  secondaryCta: { text: 'View demo', action: () => {} },
};

const getRegion = (container: HTMLElement) => container.querySelector<HTMLElement>('[role="region"]')!;

/** Decision table of the footer: the secondary CTA view and the trust line. */
const footerTable = [
  { name: 'action', secondaryCta: { text: 'View demo', action: () => {} }, tag: 'BUTTON', uiName: 'Button' },
  { name: 'href + link view', secondaryCta: { text: 'See plans', href: '#plans', viewType: 'link' as const }, tag: 'A', uiName: 'Link' },
  { name: 'href + button view', secondaryCta: { text: 'See plans', href: '#plans', viewType: 'button' as const }, tag: 'A', uiName: 'Button' },
] as const;

const trustLineTable = [
  { trustLine: undefined, text: false, info: false },
  { trustLine: true, text: true, info: false },
  { trustLine: { description: 'Cancel in your profile' }, text: true, info: true },
] as const;

describe('LimitsOverlay', () => {
  beforeEach(ignoreMissingTranslations);
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  test('Verify data-ui-name', () => {
    const { container } = render(
      <LimitsOverlay {...overlayProps} features={features} usage={{ value: 10, feature: 'Audit' }} trustLine={{ description: 'Details' }} />,
    );

    expect(extractUIName(container)).toMatchSnapshot();
  });

  test('Verify ref, className, style, id and data-testid reach the region', () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(
      <LimitsOverlay
        {...overlayProps}
        features={features}
        ref={ref}
        className='custom-class'
        style={{ marginTop: '10px' }}
        id='custom-id'
        data-testid='overlay'
      />,
    );
    const root = getRegion(container);

    expect(root).toHaveAttribute('data-ui-name', 'Limits.Overlay');
    expect(ref.current).toBe(root);
    expect(root.classList.contains('custom-class')).toBe(true);
    expect(root).toHaveStyle('margin-top: 10px');
    expect(root).toHaveAttribute('id', 'custom-id');
    expect(root).toHaveAttribute('data-testid', 'overlay');
  });

  test('Verify root props are set once, not duplicated on the wrapper', () => {
    const { container } = render(
      <LimitsOverlay {...overlayProps} features={features} className='custom-class' style={{ marginTop: '10px' }} id='custom-id' data-testid='overlay' />,
    );

    expect(container.querySelectorAll('#custom-id')).toHaveLength(1);
    expect(container.querySelectorAll('[data-testid="overlay"]')).toHaveLength(1);
    expect(container.querySelectorAll('.custom-class')).toHaveLength(1);
  });

  test('Verify overlay is a region labelled by the title, with unique ids', () => {
    const { container } = render(
      <>
        <LimitsOverlay {...overlayProps} features={features} title='First' />
        <LimitsOverlay {...overlayProps} features={features} title='Second' />
      </>,
    );
    const regions = [...container.querySelectorAll('[role="region"]')];

    expect(regions).toHaveLength(2);
    expect(regions.map((region) => container.querySelector(`[id="${region.getAttribute('aria-labelledby')}"]`)?.textContent))
      .toEqual(['First', 'Second']);
  });

  ([1, 2, 3, 4, 5] as const).forEach((headingLevel) => {
    test(`Verify headingLevel=${headingLevel}: title h${headingLevel}, tier names h${headingLevel + 1}`, () => {
      const { getByRole, getAllByRole } = render(
        <LimitsOverlay {...overlayProps} headingLevel={headingLevel} cards={[basicCard, guruCard]} />,
      );

      expect(getByRole('heading', { level: headingLevel, name: 'Title' })).toBeTruthy();
      expect(getAllByRole('heading', { level: headingLevel + 1 }).map((heading) => heading.textContent)).toEqual(['Basic', 'Guru']);
    });
  });

  test('Verify usage meter is rendered only with the usage prop', () => {
    const { queryByRole, rerender } = render(<LimitsOverlay {...overlayProps} features={features} />);

    expect(queryByRole('meter')).toBeNull();

    rerender(<LimitsOverlay {...overlayProps} features={features} usage={{ value: 10, max: 100, feature: 'Audit' }} />);
    expect(queryByRole('meter')).not.toBeNull();
  });

  trustLineTable.forEach(({ trustLine, text, info }) => {
    test(`Verify trust line for trustLine=${JSON.stringify(trustLine)}`, () => {
      const { queryByText, container } = render(<LimitsOverlay {...overlayProps} features={features} trustLine={trustLine} />);

      expect(queryByText('Cancel anytime') !== null).toBe(text);
      expect(container.querySelector('[data-ui-name="Limits.TrustLine"] button') !== null).toBe(info);
    });
  });

  footerTable.forEach(({ name, secondaryCta, tag, uiName }) => {
    test(`Verify secondary CTA with ${name} is ${uiName} <${tag.toLowerCase()}>`, () => {
      const { getByText } = render(<LimitsOverlay {...overlayProps} features={features} secondaryCta={secondaryCta} />);
      const cta = getByText(secondaryCta.text).closest('a, button')!;

      expect(cta.tagName).toBe(tag);
      expect(cta).toHaveAttribute('data-ui-name', uiName);
    });
  });

  // Defect: the shared Action renders href without viewType as Link, so the primary CTA with href is a plain link, not a primary button.
  test.fails('Verify primary CTA with href is a button-styled link', () => {
    const { getByText } = render(
      <LimitsOverlay {...overlayProps} features={features} primaryCta={{ text: 'Upgrade', href: '#upgrade' }} />,
    );
    const cta = getByText('Upgrade').closest('a')!;

    expect(cta).toHaveAttribute('href', '#upgrade');
    expect(cta).toHaveAttribute('data-ui-name', 'Button');
  });

  test('Verify only the CTA with disabled is disabled and does not call its action', () => {
    expectOnlyDisabledCtaIsBlocked((primaryCta, secondaryCta) => render(<LimitsOverlay {...overlayProps} features={features} primaryCta={primaryCta} secondaryCta={secondaryCta} />));
  });

  test('Verify footer and card CTAs call their own actions', () => {
    const primary = vi.fn();
    const secondary = vi.fn();
    const basic = vi.fn();
    const guru = vi.fn();
    const { getByText, unmount } = render(
      <LimitsOverlay {...overlayProps} features={features} primaryCta={{ text: 'Primary', action: primary }} secondaryCta={{ text: 'Secondary', action: secondary }} />,
    );

    fireEvent.click(getByText('Primary'));
    fireEvent.click(getByText('Secondary'));
    expect(primary).toHaveBeenCalledTimes(1);
    expect(secondary).toHaveBeenCalledTimes(1);
    unmount();

    const cards = render(
      <LimitsOverlay
        title='Title'
        description='Description'
        cards={[{ ...basicCard, cta: { text: 'Get Basic', action: basic } }, { ...guruCard, cta: { text: 'Get Guru', action: guru } }]}
      />,
    );

    fireEvent.click(cards.getByText('Get Guru'));
    expect(guru).toHaveBeenCalledTimes(1);
    expect(basic).not.toHaveBeenCalled();
  });

  test('Verify a card CTA with disabled is disabled and does not call its action', () => {
    const basic = vi.fn();
    const guru = vi.fn();
    const { getByRole } = render(
      <LimitsOverlay
        title='Title'
        description='Description'
        cards={[{ ...basicCard, cta: { text: 'Get Basic', action: basic, disabled: true } }, { ...guruCard, cta: { text: 'Get Guru', action: guru } }]}
      />,
    );

    expect(getByRole('button', { name: 'Get Basic' })).toHaveProperty('disabled', true);
    expect(getByRole('button', { name: 'Get Guru' })).toHaveProperty('disabled', false);
    fireEvent.click(getByRole('button', { name: 'Get Basic' }));
    fireEvent.click(getByRole('button', { name: 'Get Guru' }));
    expect(basic).not.toHaveBeenCalled();
    expect(guru).toHaveBeenCalledTimes(1);
  });

  (['link', 'button'] as const).forEach((viewType) => {
    test.fails(`Verify a CTA with href, viewType=${viewType} and disabled is marked as disabled`, () => {
      const { getByText } = render(
        <LimitsOverlay {...overlayProps} features={features} secondaryCta={{ text: 'See plans', href: '#plans', viewType, disabled: true }} />,
      );
      const cta = getByText('See plans').closest('a')!;

      expect(cta.hasAttribute('disabled') || cta.getAttribute('aria-disabled') === 'true').toBe(true);
    });
  });

  test('Verify info cards have no CTA and no footer CTA is rendered in action cards', () => {
    const info = render(<LimitsOverlay {...overlayProps} cards={[basicCard, guruCard]} />);

    expect([...info.container.querySelectorAll('[role="group"]')].every((card) => card.querySelector('a, button') === null)).toBe(true);
    info.unmount();

    const action = render(
      <LimitsOverlay title='Title' description='Description' cards={[{ ...basicCard, cta: { text: 'Get Basic', action: () => {} } }, { ...guruCard, cta: { text: 'Get Guru', action: () => {} } }]} />,
    );

    expect(action.container.querySelector('[data-ui-name="Limits.Actions"]')).toBeNull();
  });

  test('Verify each tier card is a group named by the tier', () => {
    const { getAllByRole } = render(<LimitsOverlay {...overlayProps} cards={[basicCard, guruCard]} />);

    expect(getAllByRole('group').map((group) => group.getAttribute('aria-labelledby'))).toHaveLength(2);
    expect(getAllByRole('group', { name: 'Basic' })).toHaveLength(1);
    expect(getAllByRole('group', { name: 'Guru' })).toHaveLength(1);
  });

  test('Verify price shows the period separately only when it is set', () => {
    const { getByRole } = render(<LimitsOverlay {...overlayProps} cards={[basicCard, guruCard]} />);
    const getPrice = (tier: string) => getByRole('heading', { name: tier }).nextElementSibling!;

    expect(getPrice('Basic').textContent).toBe('$99/mo');
    expect(getPrice('Basic').children[0].lastElementChild?.textContent).toBe('/mo');
    expect(getPrice('Guru').textContent).toBe('$200');
  });

  test('Verify list items: changes as old → new, count in bold, plain description', () => {
    const { getAllByRole } = render(<LimitsOverlay {...overlayProps} features={features} />);
    const [changes, count, plain] = getAllByRole('listitem');

    expect(changes.querySelector('del')?.textContent).toBe('10');
    expect(changes.querySelector('strong')?.textContent).toBe('3,000');
    expect(changes.textContent).toContain('requests/day');
    expect(count.querySelector('del')).toBeNull();
    expect(count.querySelector('strong')?.textContent).toBe('500');
    expect(plain.querySelector('del, strong')).toBeNull();
    expect(plain.textContent).toBe('API access');
  });

  test('Verify check icons of the list are hidden from assistive technologies', () => {
    const { getAllByRole } = render(<LimitsOverlay {...overlayProps} features={features} />);

    for (const item of getAllByRole('listitem')) {
      expect(item.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    }
  });

  test('Verify seamlessPurchase of an action card is rendered in the card', () => {
    const { getByRole } = render(
      <LimitsOverlay
        title='Title'
        description='Description'
        cards={[{ ...basicCard, cta: { text: 'Get Basic', action: () => {} } }, { ...guruCard, cta: { text: 'Get Guru', action: () => {} }, seamlessPurchase: { price: '$200', name: 'Guru' } }]}
      />,
    );
    const card = getByRole('group', { name: 'Guru' });

    expect(card.querySelector('[data-ui-name="Limits.SeamlessPurchaseNotice"]')).not.toBeNull();
  });
});
