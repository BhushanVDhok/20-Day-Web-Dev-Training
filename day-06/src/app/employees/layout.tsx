import Link from 'next/link'
import type { ReactNode } from 'react'

export default function EmployeesLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <div className="sub-bar">
        <span>Section: Employees</span>
        <Link href="/employees" className="link-btn">
          All Employees
        </Link>
      </div>
      {children}
    </div>
  )
}
