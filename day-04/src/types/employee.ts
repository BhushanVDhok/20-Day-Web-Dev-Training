export interface Employee {
  id: number
  name: string
  email: string
  department: string
}

export type NewEmployeeInput = Omit<Employee, 'id'>
