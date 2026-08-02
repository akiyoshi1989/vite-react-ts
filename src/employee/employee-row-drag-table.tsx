import { useState } from 'react';
import { reorderArray } from './reorder-array';
import type { Employee } from './types';
import './employee-table.css';

type EmployeeRowDragTableProps = {
  employees: Employee[];
};

export const EmployeeRowDragTable = ({ employees: initialEmployees }: EmployeeRowDragTableProps) => {
  const [employees, setEmployees] = useState(initialEmployees);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggingIndex(index);
  };

  const handleDragOver = (event: React.DragEvent<HTMLTableRowElement>, index: number) => {
    event.preventDefault();
    setDragOverIndex(index);
  };

  const handleDrop = (index: number) => {
    if (draggingIndex === null) {
      return;
    }

    setEmployees((current) => reorderArray(current, draggingIndex, index));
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
          <th aria-label="並び替え" />
          <th>ID</th>
          <th>名前</th>
          <th>メモ</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((employee, index) => (
          <tr
            key={employee.id}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(event) => handleDragOver(event, index)}
            onDrop={() => handleDrop(index)}
            onDragEnd={handleDragEnd}
            className={[
              draggingIndex === index ? 'employee-table__row--dragging' : '',
              dragOverIndex === index && draggingIndex !== index ? 'employee-table__row--drag-over' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <td className="employee-table__drag-handle" aria-hidden="true">
              ⋮⋮
            </td>
            <td>{employee.id}</td>
            <td>{employee.name}</td>
            <td>{employee.memo}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
