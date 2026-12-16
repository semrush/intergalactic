import { extractUIName } from '@semcore/testing-utils/shared/extractUINameTree.ts';
import { cleanup } from '@semcore/testing-utils/testing-library';
import { afterEach, beforeEach, describe, expect, test, vi } from '@semcore/testing-utils/vitest';
import React from 'react';

import { LimitsDropdownContent } from '../src';
import { expectOnlyDisabledCtaIsBlocked, ignoreMissingTranslations, limitsRender } from './helpers';

const contentProps = {
  title: 'Title',
  description: 'Description',
  primaryCta: { text: 'Start 7-day free trial', action: () => {} },
};

const getRoot = (container: HTMLElement) => container.firstElementChild as HTMLElement;

describe('LimitsDropdownContent', () => {
  beforeEach(ignoreMissingTranslations);
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  test('Verify data-ui-name', () => {
    const { container } = limitsRender(
      <LimitsDropdownContent
        {...contentProps}
        usage={{ feature: 'Audit', value: 100, max: 100 }}
        secondaryCta={{ text: 'See plans', href: '#plans', viewType: 'link' }}
        trustLine={{ description: 'Cancel in your profile settings' }}
      />,
    );

    expect(extractUIName(container)).toMatchSnapshot();
  });

  test('Verify ref, className, style, id and data-testid reach the root element', () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = limitsRender(
      <LimitsDropdownContent
        {...contentProps}
        ref={ref}
        className='custom-class'
        style={{ marginTop: '10px' }}
        id='custom-id'
        data-testid='dropdown-content'
      />,
    );
    const root = getRoot(container);

    expect(ref.current).toBe(root);
    expect(root.classList.contains('custom-class')).toBe(true);
    expect(root).toHaveStyle('margin-top: 10px');
    expect(root).toHaveAttribute('id', 'custom-id');
    expect(root).toHaveAttribute('data-testid', 'dropdown-content');
  });

  test('Verify only the CTA with disabled is disabled and does not call its action', () => {
    expectOnlyDisabledCtaIsBlocked((primaryCta, secondaryCta) => limitsRender(<LimitsDropdownContent {...contentProps} primaryCta={primaryCta} secondaryCta={secondaryCta} />));
  });

  test('Verify title prop does not become a native tooltip on the root', () => {
    const { container } = limitsRender(<LimitsDropdownContent {...contentProps} />);

    expect(getRoot(container).hasAttribute('title')).toBe(false);
  });

  test('Verify an empty usage list renders no meters and no counters', () => {
    const { container, queryAllByRole } = limitsRender(<LimitsDropdownContent {...contentProps} usage={[]} />);

    expect(queryAllByRole('meter')).toHaveLength(0);
    expect(container.textContent).not.toContain('used');
  });
});
