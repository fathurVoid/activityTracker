import type { Activity } from '../../types/activity'
import EmptyState from '../common/EmptyState'
import ActivityCard from './ActivityCard'

interface ActivityListProps {
  activities: Activity[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  hasActiveFilters: boolean
  onClearFilters: () => void
}

export default function ActivityList({
  activities,
  onToggle,
  onDelete,
  hasActiveFilters,
  onClearFilters,
}: ActivityListProps) {
  return (
    <section className="list-section" aria-labelledby="activities-heading">
      <div className="section-heading">
        <h2 id="activities-heading" className="section-heading__title">
          Activities
        </h2>
        <span className="count-badge">{activities.length} shown</span>
      </div>

      {activities.length === 0 ? (
        hasActiveFilters ? (
          <EmptyState
            title="No matching activities"
            message="No activities match your current search or status filter. Try another keyword or show all statuses."
            actionLabel="Clear filters"
            onAction={onClearFilters}
          />
        ) : (
          <EmptyState
            title="No activities yet"
            message="Add your first activity with the form to start tracking your work."
          />
        )
      ) : (
        <ul className="activity-list">
          {activities.map((activity) => (
            <li key={activity.id}>
              <ActivityCard
                activity={activity}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
