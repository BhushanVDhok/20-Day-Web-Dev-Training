'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  { href: '/', label: 'Overview' },
  { href: '/employees', label: 'Employees' },
  { href: '/departments', label: 'Departments' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="nav" aria-label="Primary navigation">
      {NAV_ITEMS.map((item) => {
        const isActive =
          item.href === '/'
            ? pathname === '/'
            : pathname.startsWith(item.href)

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-link${isActive ? ' nav-link-active' : ''}`}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
