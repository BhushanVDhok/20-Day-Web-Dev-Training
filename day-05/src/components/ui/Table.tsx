import type { ReactNode } from 'react'
import './Table.css'

export interface Column<T> {
  key: string
  header: string
  render: (row: T) => ReactNode
}

interface TableProps<T> {
  columns: Column<T>[]
  rows: T[]
  getRowKey: (row: T) => string | number
  caption?: string
  emptyMessage?: string
}

function Table<T>({
  columns,
  rows,
  getRowKey,
  caption,
  emptyMessage = 'No records found.',
}: TableProps<T>) {
  if (rows.length === 0) {
    return (
      <div className="table-empty" role="status">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className="table-wrap">
      <table className="table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} scope="col" className="table-th">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={getRowKey(row)} className="table-row">
              {columns.map((col) => (
                <td key={col.key} className="table-td">
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table
