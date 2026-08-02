import { describe, expect, it, afterEach } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { EmployeeRowDragTable } from './employee-row-drag-table';
import type { Employee } from './types';

const testEmployees: Employee[] = [
  { id: 1, name: '山田 太郎', memo: '営業部所属' },
  { id: 2, name: '佐藤 花子', memo: '開発部所属' },
  { id: 3, name: '鈴木 一郎', memo: '人事部所属' },
];

describe('EmployeeRowDragTable', () => {
  afterEach(() => {
    cleanup();
  });

  it('従業員一覧を描画する', () => {
    render(<EmployeeRowDragTable employees={testEmployees} />);

    expect(screen.getByText('山田 太郎')).toBeInTheDocument();
    expect(screen.getByText('佐藤 花子')).toBeInTheDocument();
    expect(screen.getByText('鈴木 一郎')).toBeInTheDocument();
  });

  it('行をドラッグ＆ドロップすると表示順序が入れ替わる', () => {
    render(<EmployeeRowDragTable employees={testEmployees} />);

    const rows = screen.getAllByRole('row').slice(1);
    const firstRow = rows[0];
    const thirdRow = rows[2];

    fireEvent.dragStart(firstRow);
    fireEvent.dragOver(thirdRow);
    fireEvent.drop(thirdRow);
    fireEvent.dragEnd(firstRow);

    const bodyRows = screen.getAllByRole('row').slice(1);
    expect(within(bodyRows[0]).getByText('佐藤 花子')).toBeInTheDocument();
    expect(within(bodyRows[1]).getByText('鈴木 一郎')).toBeInTheDocument();
    expect(within(bodyRows[2]).getByText('山田 太郎')).toBeInTheDocument();
  });
});
