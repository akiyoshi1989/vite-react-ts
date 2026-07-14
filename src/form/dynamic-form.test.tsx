import { describe, expect, it, vi, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DynamicForm } from './dynamic-form';
import type { UserFormConfig } from './types';

const testConfig: UserFormConfig = {
  userId: 'test-user',
  displayName: 'テストユーザー',
  fields: [
    {
      id: 'name',
      type: 'text',
      name: 'name',
      label: '氏名',
      required: true,
    },
    {
      id: 'bio',
      type: 'textarea',
      name: 'bio',
      label: '自己紹介',
    },
  ],
};

describe('DynamicForm', () => {
  afterEach(() => {
    cleanup();
  });

  it('設定に基づいてフィールドを描画する', () => {
    render(<DynamicForm config={testConfig} onSubmit={vi.fn()} />);

    expect(screen.getByLabelText('氏名')).toBeInTheDocument();
    expect(screen.getByLabelText('自己紹介')).toBeInTheDocument();
  });

  it('送信時に入力値を onSubmit に渡す', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<DynamicForm config={testConfig} onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText('氏名'), '山田太郎');
    await user.type(screen.getByLabelText('自己紹介'), 'よろしくお願いします');
    await user.click(screen.getByRole('button', { name: '送信' }));

    expect(onSubmit).toHaveBeenCalledWith({
      name: '山田太郎',
      bio: 'よろしくお願いします',
    });
  });
});
