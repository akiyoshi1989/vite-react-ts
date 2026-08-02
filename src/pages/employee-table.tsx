import { EmployeeColumnDndKitTable } from '../employee/employee-column-dndkit-table';
import { EmployeeColumnDragTable } from '../employee/employee-column-drag-table';
import { EmployeeRowDndKitTable } from '../employee/employee-row-dndkit-table';
import { EmployeeRowDragTable } from '../employee/employee-row-drag-table';
import { sampleEmployees } from '../employee/sample-data';
import '../employee/employee-table.css';

export const EmployeeTablePage = () => {
  return (
    <div className="employee-table-page">
      <h1>従業員一覧テーブル サンプル</h1>

      <section className="employee-table-section">
        <h2>行のドラッグ＆ドロップ（HTML5）</h2>
        <p>行をドラッグして従業員の表示順序を入れ替えられます。</p>
        <EmployeeRowDragTable employees={sampleEmployees} />
      </section>

      <section className="employee-table-section">
        <h2>列のドラッグ＆ドロップ（HTML5）</h2>
        <p>ヘッダーをドラッグして列の表示順序を入れ替えられます。</p>
        <EmployeeColumnDragTable employees={sampleEmployees} />
      </section>

      <section className="employee-table-section">
        <h2>行のドラッグ＆ドロップ（@dnd-kit）</h2>
        <p>ドラッグハンドルを操作して従業員の表示順序を入れ替えられます。</p>
        <EmployeeRowDndKitTable employees={sampleEmployees} />
      </section>

      <section className="employee-table-section">
        <h2>列のドラッグ＆ドロップ（@dnd-kit）</h2>
        <p>ヘッダーをドラッグして列の表示順序を入れ替えられます。</p>
        <EmployeeColumnDndKitTable employees={sampleEmployees} />
      </section>
    </div>
  );
};
