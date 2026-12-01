import { useState, useEffect, useCallback } from 'react'
import {
  DEPARTMENTS,
  type Department,
  type Employee,
  type FetchStatus,
  type NewEmployeeInput,
} from '../types/employee'

interface ApiUser {
  id: number
  name: string
  email: string
  address: { city: string }
}

const API_URL = 'https://jsonplaceholder.typicode.com/users'

function mapApiUser(user: ApiUser, index: number): Employee {
  const department: Department = DEPARTMENTS[index % DEPARTMENTS.length]
  return {
    id: user.id,
    name: user.name,
    email: user.email.toLowerCase(),
    department,
    city: user.address.city,
    status: index % 4 === 0 ? 'On Leave' : 'Active',
  }
}

export interface UseEmployeesResult {
  employees: Employee[]
  status: FetchStatus
  error: string | null
  retry: () => void
  addEmployee: (input: NewEmployeeInput) => void
  removeEmployee: (id: number) => void
  toggleStatus: (id: number) => void
}

function useEmployees(): UseEmployeesResult {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [status, setStatus] = useState<FetchStatus>('loading')
  const [error, setError] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  const retry = useCallback(() => {
    setAttempt((n) => n + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    setError(null)

    fetch(API_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`)
        return res.json() as Promise<ApiUser[]>
      })
      .then((users) => {
        setEmployees(users.map(mapApiUser))
        setStatus('success')
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return
        const message = err instanceof Error ? err.message : 'Failed to load employees.'
        setError(message)
        setStatus('error')
      })

    return () => controller.abort()
  }, [attempt])

  const addEmployee = useCallback((input: NewEmployeeInput) => {
    setEmployees((prev) => {
      const nextId = prev.length > 0 ? Math.max(...prev.map((e) => e.id)) + 1 : 1
      return [{ id: nextId, ...input }, ...prev]
    })
  }, [])

  const removeEmployee = useCallback((id: number) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
  }, [])

  const toggleStatus = useCallback((id: number) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id
          ? { ...emp, status: emp.status === 'Active' ? 'On Leave' : 'Active' }
          : emp
      )
    )
  }, [])

  return { employees, status, error, retry, addEmployee, removeEmployee, toggleStatus }
}

export default useEmployees
