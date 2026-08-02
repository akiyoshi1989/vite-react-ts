export type Employee = {
  id: number;
  name: string;
  memo: string;
};

export type EmployeeColumnKey = keyof Employee;
