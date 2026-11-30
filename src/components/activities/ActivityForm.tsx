import { useState, type FormEvent } from 'react'

interface ActivityFormProps {
  onAdd: (title: string) => void
  feedback: string
  onClearFeedback: () => void
}

export default function ActivityForm({
  onAdd,
  feedback,
  onClearFeedback,
}: ActivityFormProps) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedTitle = title.trim()

    if (!trimmedTitle) {
      setError('Activity title is required. Please enter a non-empty title.')
      onClearFeedback()
      return
    }

    onAdd(trimmedTitle)
    setTitle('')
    setError('')
  }

  function handleTitleChange(value: string) {
    setTitle(value)
    setError('')
    onClearFeedback()
  }

  return (
    <section className="panel form-panel" aria-labelledby="form-heading">
      <h2 id="form-heading" className="panel__title">
        Add a new activity
      </h2>
      <p className="panel__description">
        Give the activity a short, clear title. New activities start as
        Pending.
      </p>

      <form className="activity-form" onSubmit={handleSubmit} noValidate>
        <label className="field__label" htmlFor="activity-title">
          Activity title <span aria-hidden="true">*</span>
        </label>
        <input
          id="activity-title"
          className="field__input"
          type="text"
          value={title}
          placeholder="e.g. Finish the weekly report"
          onChange={(event) => handleTitleChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'activity-title-error' : undefined}
        />

        {error && (
          <p id="activity-title-error" className="form__error" role="alert">
            {error}
          </p>
        )}

        <button className="button button--primary" type="submit">
          Add activity
        </button>

        {feedback && (
          <p className="form__feedback" role="status">
            {feedback}
          </p>
        )}
      </form>
    </section>
  )
}
