import Link from 'next/link'

export default function EmployeeNotFound() {
  return (
    <div className="card">
      <h2 className="page-title">Employee not found</h2>
      <p className="page-desc">No employee record exists for this ID.</p>
      <Link href="/employees" className="link-btn">
        ← Back to Employees
      </Link>
    </div>
  )
}
