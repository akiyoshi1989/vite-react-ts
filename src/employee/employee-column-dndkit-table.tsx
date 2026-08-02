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
  horizontalListSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useState } from 'react';
import { COLUMN_DEFINITIONS, DEFAULT_COLUMN_ORDER } from './column-definitions';
import type { Employee, EmployeeColumnKey } from './types';
import './employee-table.css';

type EmployeeColumnDndKitTableProps = {
  employees: Employee[];
};

type SortableHeaderProps = {
  columnKey: EmployeeColumnKey;
};

const SortableHeader = ({ columnKey }: SortableHeaderProps) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: columnKey,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <th
      ref={setNodeRef}
      style={style}
      className={isDragging ? 'employee-table__header--dragging' : undefined}
      {...attributes}
      {...listeners}
    >
      {COLUMN_DEFINITIONS[columnKey].label}
    </th>
  );
};

export const EmployeeColumnDndKitTable = ({ employees }: EmployeeColumnDndKitTableProps) => {
  const [columnOrder, setColumnOrder] = useState<EmployeeColumnKey[]>(DEFAULT_COLUMN_ORDER);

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

    setColumnOrder((items) => {
      const oldIndex = items.indexOf(active.id as EmployeeColumnKey);
      const newIndex = items.indexOf(over.id as EmployeeColumnKey);
      return arrayMove(items, oldIndex, newIndex);
    });
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <table className="employee-table">
        <thead>
          <tr>
            <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
              {columnOrder.map((columnKey) => (
                <SortableHeader key={columnKey} columnKey={columnKey} />
              ))}
            </SortableContext>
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
    </DndContext>
  );
};
