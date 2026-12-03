import Link from 'next/link'
import { EMPLOYEES } from '@/data/employees'

export default function EmployeesPage() {
  return (
    <>
      <h2 className="page-title">Employees</h2>
      <p className="page-desc">Select an employee to view their profile.</p>

      <ul className="list">
        {EMPLOYEES.map((emp) => (
          <li key={emp.id} className="list-item">
            <div>
              <p className="list-item-title">{emp.name}</p>
              <p className="list-item-meta">
                {emp.role} · {emp.department} · {emp.status}
              </p>
            </div>
            <Link href={`/employees/${emp.id}`} className="link-btn">
              View profile
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
