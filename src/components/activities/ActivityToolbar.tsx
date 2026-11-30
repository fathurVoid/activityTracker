import type { StatusFilter } from '../../types/activity'

const filterOptions: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
]

interface ActivityToolbarProps {
  query: string
  onQueryChange: (value: string) => void
  filter: StatusFilter
  onFilterChange: (value: StatusFilter) => void
  hasActiveFilters: boolean
  onReset: () => void
}

export default function ActivityToolbar({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  hasActiveFilters,
  onReset,
}: ActivityToolbarProps) {
  return (
    <section className="panel toolbar" aria-label="Search and filter activities">
      <div className="field">
        <label className="field__label" htmlFor="activity-search">
          Search by title
        </label>
        <input
          id="activity-search"
          className="field__input"
          type="search"
          value={query}
          placeholder="Search activities..."
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </div>

      <div className="field">
        <span className="field__label" id="filter-label">
          Filter by status
        </span>
        <div className="filter-group" role="group" aria-labelledby="filter-label">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              className={`filter-button ${filter === option.value ? 'filter-button--active' : ''}`}
              type="button"
              aria-pressed={filter === option.value}
              onClick={() => onFilterChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <button
        className="button button--ghost toolbar__reset"
        type="button"
        disabled={!hasActiveFilters}
        onClick={onReset}
      >
        Reset
      </button>
    </section>
  )
}
