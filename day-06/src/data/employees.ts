export interface Employee {
  id: string
  name: string
  role: string
  department: 'Engineering' | 'Design' | 'HR' | 'Operations'
  email: string
  city: string
  status: 'Active' | 'On Leave'
}

export const EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'Aarav Sharma',
    role: 'Frontend Developer',
    department: 'Engineering',
    email: 'aarav.sharma@company.com',
    city: 'Pune',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Priya Nair',
    role: 'Product Designer',
    department: 'Design',
    email: 'priya.nair@company.com',
    city: 'Kochi',
    status: 'Active',
  },
  {
    id: '3',
    name: 'Rohan Kulkarni',
    role: 'People Operations Lead',
    department: 'HR',
    email: 'rohan.kulkarni@company.com',
    city: 'Mumbai',
    status: 'On Leave',
  },
  {
    id: '4',
    name: 'Sneha Patel',
    role: 'Backend Engineer',
    department: 'Engineering',
    email: 'sneha.patel@company.com',
    city: 'Ahmedabad',
    status: 'Active',
  },
  {
    id: '5',
    name: 'Kabir Verma',
    role: 'Operations Coordinator',
    department: 'Operations',
    email: 'kabir.verma@company.com',
    city: 'Bengaluru',
    status: 'Active',
  },
]

export function getEmployeeById(id: string): Employee | undefined {
  return EMPLOYEES.find((emp) => emp.id === id)
}
