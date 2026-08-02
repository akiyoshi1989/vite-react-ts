import { describe, expect, it, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { EmployeeColumnDndKitTable } from './employee-column-dndkit-table';
import type { Employee } from './types';

const testEmployees: Employee[] = [
  { id: 1, name: '山田 太郎', memo: '営業部所属' },
  { id: 2, name: '佐藤 花子', memo: '開発部所属' },
];

describe('EmployeeColumnDndKitTable', () => {
  afterEach(() => {
    cleanup();
  });

  it('列ヘッダーと従業員データを描画する', () => {
    render(<EmployeeColumnDndKitTable employees={testEmployees} />);

    expect(screen.getByRole('button', { name: 'ID' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '名前' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'メモ' })).toBeInTheDocument();
    expect(screen.getByText('山田 太郎')).toBeInTheDocument();
    expect(screen.getByText('佐藤 花子')).toBeInTheDocument();
  });
});
