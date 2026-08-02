import { useState } from 'react';
import { reorderArray } from './reorder-array';
import type { Employee, EmployeeColumnKey } from './types';
import './employee-table.css';

const COLUMN_DEFINITIONS: Record<EmployeeColumnKey, { label: string }> = {
  id: { label: 'ID' },
  name: { label: '名前' },
  memo: { label: 'メモ' },
};

const DEFAULT_COLUMN_ORDER: EmployeeColumnKey[] = ['id', 'name', 'memo'];

type EmployeeColumnDragTableProps = {
  employees: Employee[];
};

export const EmployeeColumnDragTable = ({ employees }: EmployeeColumnDragTableProps) => {
  const [columnOrder, setColumnOrder] = useState<EmployeeColumnKey[]>(DEFAULT_COLUMN_ORDER);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggingIndex(index);
  };

  const handleDragOver = (event: React.DragEvent<HTMLTableCellElement>, index: number) => {
    event.preventDefault();
    setDragOverIndex(index);
  };

  const handleDrop = (index: number) => {
    if (draggingIndex === null) {
      return;
    }

    setColumnOrder((current) => reorderArray(current, draggingIndex, index));
    setDraggingIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggingIndex(null);
    setDragOverIndex(null);
  };

  return (
    <table className="employee-table">
      <thead>
        <tr>
          {columnOrder.map((columnKey, index) => (
            <th
              key={columnKey}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(event) => handleDragOver(event, index)}
              onDrop={() => handleDrop(index)}
              onDragEnd={handleDragEnd}
              className={[
                draggingIndex === index ? 'employee-table__header--dragging' : '',
                dragOverIndex === index && draggingIndex !== index ? 'employee-table__header--drag-over' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {COLUMN_DEFINITIONS[columnKey].label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {employees.map((employee) => (
          <tr key={employee.id}>
            {columnOrder.map((columnKey) => (
              <td key={columnKey}>{employee[columnKey]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};
