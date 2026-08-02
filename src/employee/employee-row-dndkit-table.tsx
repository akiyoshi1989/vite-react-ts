import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useState } from 'react';
import type { Employee } from './types';
import './employee-table.css';

type EmployeeRowDndKitTableProps = {
  employees: Employee[];
};

type SortableRowProps = {
  employee: Employee;
};

const SortableRow = ({ employee }: SortableRowProps) => {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id: employee.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <tr
      ref={setNodeRef}
      style={style}
      className={isDragging ? 'employee-table__row--dragging' : undefined}
    >
      <td
        ref={setActivatorNodeRef}
        className="employee-table__drag-handle"
        aria-label="行を並び替え"
        {...attributes}
        {...listeners}
      >
        ⋮⋮
      </td>
      <td>{employee.id}</td>
      <td>{employee.name}</td>
      <td>{employee.memo}</td>
    </tr>
  );
};

export const EmployeeRowDndKitTable = ({ employees: initialEmployees }: EmployeeRowDndKitTableProps) => {
  const [employees, setEmployees] = useState(initialEmployees);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) {
      return;
    }

    setEmployees((items) => {
      const oldIndex = items.findIndex((item) => item.id === active.id);
      const newIndex = items.findIndex((item) => item.id === over.id);
      return arrayMove(items, oldIndex, newIndex);
    });
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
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
          <SortableContext items={employees.map((employee) => employee.id)} strategy={verticalListSortingStrategy}>
            {employees.map((employee) => (
              <SortableRow key={employee.id} employee={employee} />
            ))}
          </SortableContext>
        </tbody>
      </table>
    </DndContext>
  );
};
