import { useState, useMemo } from 'react'
import EmployeeForm from './components/EmployeeForm'
import Input from './components/ui/Input'
import Button from './components/ui/Button'
import Table, { type Column } from './components/ui/Table'
import { INITIAL_EMPLOYEES } from './data/initialEmployees'
import type { Employee, NewEmployeeInput } from './types/employee'
import './App.css'

function App() {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES)
  const [query, setQuery] = useState('')

  function handleAddEmployee(input: NewEmployeeInput): void {
    const nextId = employees.length > 0 ? Math.max(...employees.map((e) => e.id)) + 1 : 1
    setEmployees((prev) => [...prev, { id: nextId, ...input }])
  }

  function handleRemoveEmployee(id: number): void {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return employees
    return employees.filter(
      (emp) =>
        emp.name.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.department.toLowerCase().includes(q)
    )
  }, [employees, query])

  const columns: Column<Employee>[] = [
    { key: 'name', header: 'Name', render: (emp) => emp.name },
    { key: 'email', header: 'Email', render: (emp) => emp.email },
    { key: 'department', header: 'Department', render: (emp) => emp.department },
    {
      key: 'actions',
      header: 'Actions',
      render: (emp) => (
        <Button
          variant="danger"
          onClick={() => handleRemoveEmployee(emp.id)}
          aria-label={`Remove ${emp.name}`}
        >
          Remove
        </Button>
      ),
    },
  ]

  return (
    <div className="layout">
      <header className="header">
        <div className="header-inner">
          <h1 className="header-title">Employee Directory</h1>
          <p className="header-subtitle">Day 04 – Reusable UI &amp; Front-end Testing</p>
        </div>
      </header>

      <main className="main">
        <EmployeeForm onAddEmployee={handleAddEmployee} />

        <section aria-label="Employee list">
          <div className="toolbar">
            <div className="toolbar-search">
              <Input
                id="emp-search"
                label="Filter employees"
                value={query}
                onChange={setQuery}
                placeholder="Search by name, email, or department…"
              />
            </div>
            {query && (
              <Button variant="secondary" onClick={() => setQuery('')}>
                Clear
              </Button>
            )}
          </div>

          <p className="result-count">
            Showing {filtered.length} of {employees.length} employees
          </p>

          <Table
            columns={columns}
            rows={filtered}
            getRowKey={(emp) => emp.id}
            caption="Employees"
            emptyMessage={
              query ? `No employees match "${query}".` : 'No employees added yet.'
            }
          />
        </section>
      </main>
    </div>
  )
}

export default App
