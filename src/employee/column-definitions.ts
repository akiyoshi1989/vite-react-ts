import type { EmployeeColumnKey } from './types';

export const COLUMN_DEFINITIONS: Record<EmployeeColumnKey, { label: string }> = {
  id: { label: 'ID' },
  name: { label: '名前' },
  memo: { label: 'メモ' },
};

export const DEFAULT_COLUMN_ORDER: EmployeeColumnKey[] = ['id', 'name', 'memo'];
