interface ActivitySummaryProps {
  total: number
  pending: number
  completed: number
}

export default function ActivitySummary({
  total,
  pending,
  completed,
}: ActivitySummaryProps) {
  return (
    <section className="summary" aria-labelledby="summary-heading">
      <h2 id="summary-heading" className="visually-hidden">
        Activity statistics
      </h2>

      <div className="summary__card" data-icon="≡">
        <span className="summary__label">Total activities</span>
        <strong className="summary__value">{total}</strong>
        <span className="summary__hint">All activities in your list</span>
      </div>

      <div className="summary__card summary__card--pending" data-icon="○">
        <span className="summary__label">Pending</span>
        <strong className="summary__value">{pending}</strong>
        <span className="summary__hint">Still waiting to be done</span>
      </div>

      <div className="summary__card summary__card--completed" data-icon="✓">
        <span className="summary__label">Completed</span>
        <strong className="summary__value">{completed}</strong>
        <span className="summary__hint">Finished and checked off</span>
      </div>
    </section>
  )
}
