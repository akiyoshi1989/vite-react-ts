import { describe, expect, it, vi, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { getFieldAdapter } from './field-adapter-registry';

describe('fieldAdapterRegistry', () => {
  afterEach(() => {
    cleanup();
  });

  it('テキストアダプターが text input を返す', () => {
    const adapter = getFieldAdapter('text');
    render(
      adapter.render({
        field: {
          id: 'name',
          type: 'text',
          name: 'name',
          label: '氏名',
        },
        value: '',
        onChange: vi.fn(),
      }),
    );

    expect(screen.getByLabelText('氏名')).toHaveAttribute('type', 'text');
  });

  it('テキストエリアアダプターが textarea を返す', () => {
    const adapter = getFieldAdapter('textarea');
    render(
      adapter.render({
        field: {
          id: 'bio',
          type: 'textarea',
          name: 'bio',
          label: '自己紹介',
        },
        value: '',
        onChange: vi.fn(),
      }),
    );

    expect(screen.getByLabelText('自己紹介').tagName).toBe('TEXTAREA');
  });

  it('日付アダプターが date input を返す', () => {
    const adapter = getFieldAdapter('date');
    render(
      adapter.render({
        field: {
          id: 'birthDate',
          type: 'date',
          name: 'birthDate',
          label: '生年月日',
        },
        value: '',
        onChange: vi.fn(),
      }),
    );

    expect(screen.getByLabelText('生年月日')).toHaveAttribute('type', 'date');
  });

  it('画像アダプターが file input を返す', () => {
    const adapter = getFieldAdapter('image');
    render(
      adapter.render({
        field: {
          id: 'avatar',
          type: 'image',
          name: 'avatar',
          label: 'プロフィール画像',
        },
        value: null,
        onChange: vi.fn(),
      }),
    );

    expect(screen.getByLabelText('プロフィール画像')).toHaveAttribute('type', 'file');
    expect(screen.getByLabelText('プロフィール画像')).toHaveAttribute('accept', 'image/*');
  });

  it('未対応の型ではエラーを投げる', () => {
    expect(() => getFieldAdapter('unknown' as 'text')).toThrow('Unsupported field type: unknown');
  });
});
