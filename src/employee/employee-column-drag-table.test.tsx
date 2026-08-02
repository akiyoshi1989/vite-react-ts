import { describe, expect, it, afterEach } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { EmployeeColumnDragTable } from './employee-column-drag-table';
import type { Employee } from './types';

const testEmployees: Employee[] = [
  { id: 1, name: '山田 太郎', memo: '営業部所属' },
  { id: 2, name: '佐藤 花子', memo: '開発部所属' },
];

describe('EmployeeColumnDragTable', () => {
  afterEach(() => {
    cleanup();
  });

  it('列ヘッダーと従業員データを描画する', () => {
    render(<EmployeeColumnDragTable employees={testEmployees} />);

    expect(screen.getByRole('columnheader', { name: 'ID' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: '名前' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'メモ' })).toBeInTheDocument();
    expect(screen.getByText('山田 太郎')).toBeInTheDocument();
  });

  it('列ヘッダーをドラッグ＆ドロップすると表示順序が入れ替わる', () => {
    render(<EmployeeColumnDragTable employees={testEmployees} />);

    const headers = screen.getAllByRole('columnheader');
    const idHeader = headers[0];
    const memoHeader = headers[2];

    fireEvent.dragStart(idHeader);
    fireEvent.dragOver(memoHeader);
    fireEvent.drop(memoHeader);
    fireEvent.dragEnd(idHeader);

    const updatedHeaders = screen.getAllByRole('columnheader');
    expect(updatedHeaders.map((header) => header.textContent)).toEqual(['名前', 'メモ', 'ID']);

    const firstRowCells = within(screen.getAllByRole('row')[1]).getAllByRole('cell');
    expect(firstRowCells.map((cell) => cell.textContent)).toEqual(['山田 太郎', '営業部所属', '1']);
  });
});
