import { extractUIName } from '@semcore/testing-utils/shared/extractUINameTree.ts';
import { runDependencyCheckTests, runTranslationsCheckTest } from '@semcore/testing-utils/shared-tests';
import { render, userEvent, cleanup } from '@semcore/testing-utils/testing-library';
import { expect, test, describe, beforeEach, vi } from '@semcore/testing-utils/vitest';
import * as React from 'react';

import InputTags from '../src';

describe('input-tags Translations exports', () => {
  runTranslationsCheckTest('@semcore/input-tags');
});

describe('input-tags Dependency imports', () => {
  runDependencyCheckTests('input-tags');
});

describe('InputTags', () => {
  beforeEach(cleanup);

  test('Verify data-ui-name', () => {
    const inputTags = (
      <InputTags>
        <InputTags.TagsContainer>
          <InputTags.Tag theme='primary' editable>
            <InputTags.Tag.Circle />
            <InputTags.Tag.Addon />
            <InputTags.Tag.Text>
              <InputTags.Tag.Text.Content />
            </InputTags.Tag.Text>
            <InputTags.Tag.Close />
          </InputTags.Tag>
        </InputTags.TagsContainer>
        <InputTags.Value aria-label='input with tags' value='' />
      </InputTags>
    );

    const { container } = render(inputTags);
    const result = extractUIName(container);

    expect(result).toMatchSnapshot();
  });

  test('Verify calls onClick', async () => {
    const onClick = vi.fn();
    const { getByRole } = render(
      <InputTags>
        <InputTags.Tag theme='primary' editable data-testid='tag' onClick={onClick}>
          <InputTags.Tag.Text>tag</InputTags.Tag.Text>
          <InputTags.Tag.Close />
        </InputTags.Tag>
        <InputTags.Value aria-label='input with tags' value='' />
      </InputTags>,
    );

    await userEvent.tab();
    expect(getByRole('button', { name: 'tag' })).toHaveFocus();
    await userEvent.keyboard('[Enter]');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('Verify tags add on paste', async () => {
    const onAppend = vi.fn();

    const { getByRole } = render(
      <InputTags onAppend={onAppend}>
        <InputTags.Value aria-label='input with tags' value='' />
      </InputTags>,
    );

    const input = getByRole('textbox');

    await userEvent.click(input);
    await userEvent.paste('foo,bar');

    expect(onAppend).toHaveBeenCalledWith(['foo', 'bar'], expect.anything());
  });

  test('Verify onAppend calls on Enter ', async () => {
    const onAdd = vi.fn();
    const onAppend = vi.fn();

    const { getByRole } = render(
      <InputTags onAppend={onAppend}>
        <InputTags.Value aria-label='input with tags' />
      </InputTags>,
    );

    const input = getByRole('textbox');

    await userEvent.type(input, 'foo');
    await userEvent.keyboard('{Enter}');

    expect(onAppend).toHaveBeenCalledWith(['foo'], expect.anything());
    expect(onAppend).toHaveBeenCalledTimes(1);
  });

  test('Verify onAppend is called with keyboard event on delimiter', async () => {
    const onAppend = vi.fn();

    const { getByRole } = render(
      <InputTags onAppend={onAppend}>
        <InputTags.Value aria-label='input with tags' />
      </InputTags>,
    );

    await userEvent.type(getByRole('textbox'), 'foo,');

    expect(onAppend).toHaveBeenCalledTimes(1);
    expect(onAppend).toHaveBeenCalledWith(['foo'], expect.objectContaining({ type: 'keydown', key: ',' }));
  });

  test('Verify tag is added on blur', async () => {
    const onAppend = vi.fn();

    const { getByRole, getByTestId } = render(
      <>
        <InputTags onAppend={onAppend}>
          <InputTags.Value aria-label='input with tags' />
        </InputTags>
        <button type='button' data-testid='outside'>
          outside
        </button>
      </>,
    );

    await userEvent.type(getByRole('textbox'), 'foo');
    await userEvent.click(getByTestId('outside'));

    expect(onAppend).toHaveBeenCalledTimes(1);
    expect(onAppend).toHaveBeenCalledWith(['foo'], expect.objectContaining({ type: 'blur' }));
  });

  test('Verify tag is not added on blur when input is empty or whitespace only', async () => {
    const onAppend = vi.fn();

    const { getByRole, getByTestId } = render(
      <>
        <InputTags onAppend={onAppend}>
          <InputTags.Value aria-label='input with tags' />
        </InputTags>
        <button type='button' data-testid='outside'>
          outside
        </button>
      </>,
    );

    const input = getByRole('textbox');

    await userEvent.click(input);
    await userEvent.click(getByTestId('outside'));

    await userEvent.type(input, '   ');
    await userEvent.click(getByTestId('outside'));

    expect(onAppend).not.toHaveBeenCalled();
  });

  test('Verify onRemove calls when tag is removed by Backspace', async () => {
    const onRemove = vi.fn();

    const { getByRole } = render(
      <InputTags defaultValue={['foo']} onRemove={onRemove}>
        <InputTags.Value aria-label='input with tags' />
      </InputTags>,
    );

    const input = getByRole('textbox');

    await userEvent.click(input);
    await userEvent.keyboard('{Backspace}');

    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onRemove.mock.calls[0][0]).toEqual(expect.objectContaining({ type: 'keydown', key: 'Backspace' }));
  });
});
