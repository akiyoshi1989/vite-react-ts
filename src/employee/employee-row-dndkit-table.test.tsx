import { describe, expect, it, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { EmployeeRowDndKitTable } from './employee-row-dndkit-table';
import type { Employee } from './types';

const testEmployees: Employee[] = [
  { id: 1, name: '山田 太郎', memo: '営業部所属' },
  { id: 2, name: '佐藤 花子', memo: '開発部所属' },
  { id: 3, name: '鈴木 一郎', memo: '人事部所属' },
];

describe('EmployeeRowDndKitTable', () => {
  afterEach(() => {
    cleanup();
  });

  it('従業員一覧を描画する', () => {
    render(<EmployeeRowDndKitTable employees={testEmployees} />);

    expect(screen.getByText('山田 太郎')).toBeInTheDocument();
    expect(screen.getByText('佐藤 花子')).toBeInTheDocument();
    expect(screen.getByText('鈴木 一郎')).toBeInTheDocument();
  });

  it('各行にドラッグハンドルを表示する', () => {
    render(<EmployeeRowDndKitTable employees={testEmployees} />);

    expect(screen.getAllByLabelText('行を並び替え')).toHaveLength(3);
  });
});
