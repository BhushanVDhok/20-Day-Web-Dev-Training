import { EMPLOYEES } from '@/data/employees'

export default function DepartmentsPage() {
  const departments = Array.from(new Set(EMPLOYEES.map((e) => e.department)))

  return (
    <>
      <h2 className="page-title">Departments</h2>
      <p className="page-desc">Headcount grouped by department.</p>

      <ul className="list">
        {departments.map((dept) => {
          const members = EMPLOYEES.filter((e) => e.department === dept)
          return (
            <li key={dept} className="list-item">
              <div>
                <p className="list-item-title">{dept}</p>
                <p className="list-item-meta">
                  {members.map((m) => m.name).join(', ')}
                </p>
              </div>
              <span className="list-item-meta">{members.length} members</span>
            </li>
          )
        })}
      </ul>
    </>
  )
}
