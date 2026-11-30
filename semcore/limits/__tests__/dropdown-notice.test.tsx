import { extractUIName } from '@semcore/testing-utils/shared/extractUINameTree.ts';
import { cleanup, render } from '@semcore/testing-utils/testing-library';
import { afterEach, beforeEach, describe, expect, test, vi } from '@semcore/testing-utils/vitest';
import React from 'react';

import { ignoreMissingTranslations } from './helpers';
import { LimitsDropdownNotice } from '../src';

const noticeProps = {
  text: 'Description',
  primaryCta: <button type='button'>Upgrade to Pro</button>,
};

const getRoot = (container: HTMLElement) => container.firstElementChild as HTMLElement;

describe('LimitsDropdownNotice', () => {
  beforeEach(ignoreMissingTranslations);
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  test('Verify data-ui-name', () => {
    const { container } = render(
      <LimitsDropdownNotice
        {...noticeProps}
        title='Title'
        secondaryCta={<a href='#plans'>See plans</a>}
        trustLine={{ description: 'Cancel in your profile settings' }}
      />,
    );

    expect(extractUIName(container)).toMatchSnapshot();
  });

  test('Verify ref, className, style, id and data-testid reach the root element', () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(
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

  test('Verify title prop does not become a native tooltip on the root', () => {
    const { container } = render(<LimitsDropdownNotice {...noticeProps} title='Title' />);

    expect(getRoot(container).hasAttribute('title')).toBe(false);
  });
});
