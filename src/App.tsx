import { useState } from 'react'
import ActivityForm from './components/activities/ActivityForm'
import ActivityList from './components/activities/ActivityList'
import ActivitySummary from './components/activities/ActivitySummary'
import ActivityToolbar from './components/activities/ActivityToolbar'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import { studentIdentity } from './config/student'
import { initialActivities } from './data/initialActivities'
import type { Activity, StatusFilter } from './types/activity'

export default function App() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<StatusFilter>('all')
  const [feedback, setFeedback] = useState('')

  const normalizedQuery = query.trim().toLowerCase()
  const hasActiveFilters = normalizedQuery.length > 0 || filter !== 'all'

  // Derived values: always calculated from the current state, never stored twice.
  const filteredActivities = activities.filter((activity) => {
    const matchesQuery = activity.title.toLowerCase().includes(normalizedQuery)
    const matchesFilter = filter === 'all' || activity.status === filter
    return matchesQuery && matchesFilter
  })

  const pendingCount = activities.filter(
    (activity) => activity.status === 'pending',
  ).length
  const completedCount = activities.filter(
    (activity) => activity.status === 'completed',
  ).length

  function handleAdd(title: string) {
    const activity: Activity = {
      id: crypto.randomUUID(),
      title,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }

    setActivities((current) => [activity, ...current])
    setFeedback(`“${title}” was added successfully.`)
  }

  function handleToggle(id: string) {
    setActivities((current) =>
      current.map((activity) =>
        activity.id === id
          ? {
              ...activity,
              status:
                activity.status === 'pending' ? 'completed' : 'pending',
            }
          : activity,
      ),
    )
  }

  function handleDelete(id: string) {
    setActivities((current) =>
      current.filter((activity) => activity.id !== id),
    )
  }

  function handleResetFilters() {
    setQuery('')
    setFilter('all')
  }

  return (
    <div className="app-shell">
      <Header
        studentName={studentIdentity.name}
        studentNim={studentIdentity.nim}
      />

      <main className="page-main">
        <ActivitySummary
          total={activities.length}
          pending={pendingCount}
          completed={completedCount}
        />

        <div className="tracker-layout">
          <ActivityForm
            onAdd={handleAdd}
            feedback={feedback}
            onClearFeedback={() => setFeedback('')}
          />

          <div className="tracker-workspace">
            <ActivityToolbar
              query={query}
              onQueryChange={setQuery}
              filter={filter}
              onFilterChange={setFilter}
              hasActiveFilters={hasActiveFilters}
              onReset={handleResetFilters}
            />
            <ActivityList
              activities={filteredActivities}
              onToggle={handleToggle}
              onDelete={handleDelete}
              hasActiveFilters={hasActiveFilters}
              onClearFilters={handleResetFilters}
            />
          </div>
        </div>
      </main>

      <Footer
        studentName={studentIdentity.name}
        studentNim={studentIdentity.nim}
      />
    </div>
  )
}
