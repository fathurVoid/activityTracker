import type { Activity } from '../../types/activity'

interface ActivityCardProps {
  activity: Activity
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export default function ActivityCard({
  activity,
  onToggle,
  onDelete,
}: ActivityCardProps) {
  const isCompleted = activity.status === 'completed'
  const createdAt = dateFormatter.format(new Date(activity.createdAt))

  return (
    <article className={`activity-card ${isCompleted ? 'activity-card--done' : ''}`}>
      <div className="activity-card__content">
        <div className="activity-card__heading">
          <h3 className="activity-card__title">{activity.title}</h3>
          <span
            className={`status-badge ${isCompleted ? 'status-badge--completed' : 'status-badge--pending'}`}
          >
            {isCompleted ? 'Completed' : 'Pending'}
          </span>
        </div>
        <p className="activity-card__meta">Created {createdAt}</p>
      </div>

      <div className="activity-card__actions">
        <button
          className="button button--secondary"
          type="button"
          onClick={() => onToggle(activity.id)}
        >
          {isCompleted ? 'Mark pending' : 'Mark completed'}
        </button>
        <button
          className="button button--danger"
          type="button"
          onClick={() => onDelete(activity.id)}
          aria-label={`Delete ${activity.title}`}
        >
          Delete
        </button>
      </div>
    </article>
  )
}
