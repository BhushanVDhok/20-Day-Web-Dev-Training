import SummaryCard from '../ui/SummaryCard'
import { DEPARTMENTS, type Employee } from '../../types/employee'
import './EmployeeStats.css'

interface EmployeeStatsProps {
  employees: Employee[]
}

function EmployeeStats({ employees }: EmployeeStatsProps) {
  const total = employees.length
  const activeCount = employees.filter((e) => e.status === 'Active').length
  const leaveCount = employees.filter((e) => e.status === 'On Leave').length

  return (
    <section aria-label="Employee summary" className="stats-grid">
      <SummaryCard title="Total Employees" value={total} note="in directory" />
      <SummaryCard title="Active" value={activeCount} note="currently working" />
      <SummaryCard title="On Leave" value={leaveCount} note="approved absence" />
      <SummaryCard title="Departments" value={DEPARTMENTS.length} note="active teams" />
    </section>
  )
}

export default EmployeeStats
