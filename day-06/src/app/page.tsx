import Link from 'next/link'
import { EMPLOYEES } from '@/data/employees'

export default function HomePage() {
  const activeCount = EMPLOYEES.filter((e) => e.status === 'Active').length
  const leaveCount = EMPLOYEES.filter((e) => e.status === 'On Leave').length
  const departmentCount = new Set(EMPLOYEES.map((e) => e.department)).size

  return (
    <>
      <h2 className="page-title">Overview</h2>
      <p className="page-desc">
        Multi-page Next.js App Router application with shared root layout, nested layout, and dynamic routes.
      </p>

      <div className="card-grid">
        <div className="card">
          <p className="card-label">Total Employees</p>
          <p className="card-value">{EMPLOYEES.length}</p>
          <p className="card-note">in directory</p>
        </div>
        <div className="card">
          <p className="card-label">Active</p>
          <p className="card-value">{activeCount}</p>
          <p className="card-note">currently working</p>
        </div>
        <div className="card">
          <p className="card-label">On Leave</p>
          <p className="card-value">{leaveCount}</p>
          <p className="card-note">approved absence</p>
        </div>
        <div className="card">
          <p className="card-label">Departments</p>
          <p className="card-value">{departmentCount}</p>
          <p className="card-note">active teams</p>
        </div>
      </div>

      <Link href="/employees" className="link-btn">
        Browse Employees →
      </Link>
    </>
  )
}
