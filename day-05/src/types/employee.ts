export type Department = 'Engineering' | 'Design' | 'HR' | 'Operations'

export type EmployeeStatus = 'Active' | 'On Leave'

export interface Employee {
  id: number
  name: string
  email: string
  department: Department
  city: string
  status: EmployeeStatus
}

export type NewEmployeeInput = Omit<Employee, 'id'>

export type FetchStatus = 'loading' | 'success' | 'error'

export const DEPARTMENTS: Department[] = ['Engineering', 'Design', 'HR', 'Operations']
