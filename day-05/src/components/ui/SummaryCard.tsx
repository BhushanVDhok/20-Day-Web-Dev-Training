import './SummaryCard.css'

interface SummaryCardProps {
  title: string
  value: string | number
  note?: string
}

function SummaryCard({ title, value, note }: SummaryCardProps) {
  return (
    <div className="summary-card">
      <p className="summary-card-title">{title}</p>
      <p className="summary-card-value">{value}</p>
      {note && <p className="summary-card-note">{note}</p>}
    </div>
  )
}

export default SummaryCard
