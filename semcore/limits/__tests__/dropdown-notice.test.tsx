import { extractUIName } from '@semcore/testing-utils/shared/extractUINameTree.ts';
import { cleanup } from '@semcore/testing-utils/testing-library';
import { afterEach, beforeEach, describe, expect, test, vi } from '@semcore/testing-utils/vitest';
import React from 'react';

import { expectOnlyDisabledCtaIsBlocked, ignoreMissingTranslations, limitsRender } from './helpers';
import { LimitsDropdownNotice } from '../src';

const noticeProps = {
  title: 'Title',
  description: 'Description',
  primaryCta: { text: 'Upgrade to Pro', action: () => {} },
};

const getRoot = (container: HTMLElement) => container.firstElementChild as HTMLElement;

/**
 * Each-choice: the optional parts render independently, so every value of every prop appears once.
 * secondaryCta: set / none; trustLine: none / true / with description.
 */
const optionalParts = [
  { secondaryCta: true, trustLine: { description: 'Cancel in your profile settings' } },
  { secondaryCta: false, trustLine: true },
  { secondaryCta: true, trustLine: undefined },
] as const;

describe('LimitsDropdownNotice', () => {
  beforeEach(ignoreMissingTranslations);
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  test('Verify data-ui-name', () => {
    const { container } = limitsRender(
      <LimitsDropdownNotice
        {...noticeProps}
        secondaryCta={{ text: 'See plans', href: '#plans', viewType: 'link' }}
        trustLine={{ description: 'Cancel in your profile settings' }}
      />,
    );

    expect(extractUIName(container)).toMatchSnapshot();
  });

  test('Verify ref, className, style, id and data-testid reach the root element', () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = limitsRender(
      <LimitsDropdownNotice
        {...noticeProps}
        ref={ref}
        className='custom-class'
        style={{ marginTop: '10px' }}
        id='custom-id'
        data-testid='dropdown-notice'
      />,
    );
    const root = getRoot(container);

    expect(ref.current).toBe(root);
    expect(root.classList.contains('custom-class')).toBe(true);
    expect(root).toHaveStyle('margin-top: 10px');
    expect(root).toHaveAttribute('id', 'custom-id');
    expect(root).toHaveAttribute('data-testid', 'dropdown-notice');
  });

  optionalParts.forEach(({ secondaryCta, trustLine }) => {
    const trustLineName = typeof trustLine === 'object' ? 'description' : String(trustLine);

    test(`Verify elements with secondaryCta=${secondaryCta}, trustLine=${trustLineName}`, () => {
      const { queryByText, queryByRole } = limitsRender(
        <LimitsDropdownNotice
          {...noticeProps}
          secondaryCta={secondaryCta ? { text: 'See plans', href: '#plans', viewType: 'link' } : undefined}
          trustLine={trustLine}
        />,
      );

      expect(queryByText('Description')).not.toBeNull();
      expect(queryByRole('button', { name: 'Upgrade to Pro' })).not.toBeNull();
      expect(queryByText('Title')).not.toBeNull();
      expect(queryByRole('link', { name: 'See plans' }) !== null).toBe(secondaryCta);
      expect(queryByText('Cancel anytime') !== null).toBe(trustLine !== undefined);
      expect(queryByRole('button', { name: 'Cancellation details' }) !== null).toBe(typeof trustLine === 'object');
    });
  });

  test('Verify only the CTA with disabled is disabled and does not call its action', () => {
    expectOnlyDisabledCtaIsBlocked((primaryCta, secondaryCta) => limitsRender(<LimitsDropdownNotice {...noticeProps} primaryCta={primaryCta} secondaryCta={secondaryCta} />));
  });

  test('Verify title prop does not become a native tooltip on the root', () => {
    const { container } = limitsRender(<LimitsDropdownNotice {...noticeProps} />);

    expect(getRoot(container).hasAttribute('title')).toBe(false);
  });
});
