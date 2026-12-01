import { useState, useMemo } from 'react'
import useEmployees from './hooks/useEmployees'
import EmployeeStats from './components/employees/EmployeeStats'
import EmployeeForm from './components/employees/EmployeeForm'
import Input from './components/ui/Input'
import Select from './components/ui/Select'
import Button from './components/ui/Button'
import Table, { type Column } from './components/ui/Table'
import { DEPARTMENTS, type Employee } from './types/employee'
import './App.css'

function App() {
  const {
    employees,
    status,
    error,
    retry,
    addEmployee,
    removeEmployee,
    toggleStatus,
  } = useEmployees()

  const [query, setQuery] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('ALL')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return employees.filter((emp) => {
      const matchesDept =
        departmentFilter === 'ALL' || emp.department === departmentFilter
      const matchesQuery =
        !q ||
        emp.name.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.city.toLowerCase().includes(q)
      return matchesDept && matchesQuery
    })
  }, [employees, query, departmentFilter])

  const columns: Column<Employee>[] = [
    { key: 'name', header: 'Name', render: (emp) => emp.name },
    { key: 'email', header: 'Email', render: (emp) => emp.email },
    { key: 'department', header: 'Department', render: (emp) => emp.department },
    { key: 'city', header: 'City', render: (emp) => emp.city },
    {
      key: 'status',
      header: 'Status',
      render: (emp) => (
        <button
          type="button"
          className={`status-badge ${emp.status === 'Active' ? 'status-active' : 'status-leave'}`}
          onClick={() => toggleStatus(emp.id)}
          title="Click to toggle status"
        >
          {emp.status}
        </button>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (emp) => (
        <Button
          variant="danger"
          onClick={() => removeEmployee(emp.id)}
          aria-label={`Remove ${emp.name}`}
        >
          Remove
        </Button>
      ),
    },
  ]

  const hasFilters = query.trim() !== '' || departmentFilter !== 'ALL'

  function clearFilters(): void {
    setQuery('')
    setDepartmentFilter('ALL')
  }

  return (
    <div className="layout">
      <header className="header">
        <div className="header-inner">
          <div>
            <h1 className="header-title">Employee Mini-Dashboard</h1>
            <p className="header-subtitle">Day 05 – Front-End Checkpoint</p>
          </div>
          <span className="header-tag">React + TypeScript</span>
        </div>
      </header>

      <main className="main">
        {status === 'loading' && (
          <div className="state-box" role="status">
            <span className="spinner" aria-hidden="true" />
            <p>Loading employee directory…</p>
          </div>
        )}

        {status === 'error' && (
          <div className="state-box state-error" role="alert">
            <p>Could not load employees: {error}</p>
            <Button variant="secondary" onClick={retry}>
              Retry
            </Button>
          </div>
        )}

        {status === 'success' && (
          <>
            <EmployeeStats employees={employees} />
            <EmployeeForm onAddEmployee={addEmployee} />

            <section aria-label="Employee directory">
              <div className="toolbar">
                <div className="toolbar-search">
                  <Input
                    id="emp-search"
                    label="Search"
                    value={query}
                    onChange={setQuery}
                    placeholder="Search by name, email, or city…"
                  />
                </div>
                <div className="toolbar-dept">
                  <Select
                    id="dept-filter"
                    label="Filter by department"
                    value={departmentFilter}
                    options={[
                      { label: 'All departments', value: 'ALL' },
                      ...DEPARTMENTS.map((d) => ({ label: d, value: d })),
                    ]}
                    onChange={setDepartmentFilter}
                  />
                </div>
                {hasFilters && (
                  <Button variant="secondary" onClick={clearFilters}>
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
                caption="Employee directory"
                emptyMessage="No employees match the current filters."
              />
            </section>
          </>
        )}
      </main>
    </div>
  )
}

export default App
