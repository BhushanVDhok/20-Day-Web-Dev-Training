import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getEmployeeById } from '@/data/employees'

interface EmployeeDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function EmployeeDetailPage({ params }: EmployeeDetailPageProps) {
  const { id } = await params
  const employee = getEmployeeById(id)

  if (!employee) {
    notFound()
  }

  return (
    <>
      <h2 className="page-title">{employee.name}</h2>
      <p className="page-desc">{employee.role}</p>

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <dl className="detail-dl">
          <dt>Department</dt>
          <dd>{employee.department}</dd>
          <dt>Email</dt>
          <dd>{employee.email}</dd>
          <dt>City</dt>
          <dd>{employee.city}</dd>
          <dt>Status</dt>
          <dd>{employee.status}</dd>
        </dl>
      </div>

      <Link href="/employees" className="link-btn">
        ← Back to Employees
      </Link>
    </>
  )
}
