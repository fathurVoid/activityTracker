import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

function getCards(container: HTMLElement) {
  return Array.from(container.querySelectorAll('.activity-card'))
}

function getSummaryValues(container: HTMLElement) {
  return Array.from(container.querySelectorAll('.summary__value')).map(
    (element) => element.textContent,
  )
}

function getCardByTitle(container: HTMLElement, title: string) {
  const heading = Array.from(
    container.querySelectorAll('.activity-card__title'),
  ).find((element) => element.textContent?.trim() === title)
  const card = heading?.closest('.activity-card')

  if (!card) {
    throw new Error(`Activity card "${title}" was not found`)
  }

  return card as HTMLElement
}

describe('Activity Tracker', () => {
  it('renders seeded activities and summary counts', () => {
    const { container } = render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Activity Tracker' }),
    ).toBeTruthy()
    expect(getCards(container)).toHaveLength(3)
    expect(getSummaryValues(container)).toEqual(['3', '2', '1'])
  })

  it('adds a valid activity and shows success feedback', () => {
    const { container } = render(<App />)

    fireEvent.change(screen.getByLabelText(/Activity title/), {
      target: { value: 'Write unit tests' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Add activity' }))

    expect(getCards(container)).toHaveLength(4)
    expect(screen.getByText('Write unit tests')).toBeTruthy()
    expect(screen.getByRole('status').textContent).toMatch(/added successfully/)
    expect(getSummaryValues(container)).toEqual(['4', '3', '1'])
  })

  it('rejects empty and whitespace-only titles', () => {
    const { container } = render(<App />)
    const input = screen.getByLabelText(/Activity title/)
    const submit = screen.getByRole('button', { name: 'Add activity' })

    fireEvent.click(submit)
    expect(screen.getByRole('alert').textContent).toMatch(/required/)
    expect(getCards(container)).toHaveLength(3)

    fireEvent.change(input, { target: { value: '   ' } })
    fireEvent.click(submit)
    expect(screen.getByRole('alert').textContent).toMatch(/required/)
    expect(getCards(container)).toHaveLength(3)
  })

  it('clears stale success feedback when a later submit is invalid', () => {
    const { container } = render(<App />)
    const input = screen.getByLabelText(/Activity title/)
    const submit = screen.getByRole('button', { name: 'Add activity' })

    fireEvent.change(input, { target: { value: 'Valid activity' } })
    fireEvent.click(submit)
    expect(screen.getByRole('status')).toBeTruthy()

    fireEvent.click(submit)
    expect(screen.queryByRole('status')).toBeNull()
    expect(screen.getByRole('alert')).toBeTruthy()
    expect(getCards(container)).toHaveLength(4)
  })

  it('toggles status in both directions and deletes an activity', () => {
    const { container } = render(<App />)
    const title = 'Practice props and event handling'

    fireEvent.click(
      within(getCardByTitle(container, title)).getByRole('button', {
        name: 'Mark completed',
      }),
    )
    expect(
      within(getCardByTitle(container, title)).getByText('Completed'),
    ).toBeTruthy()

    fireEvent.click(
      within(getCardByTitle(container, title)).getByRole('button', {
        name: 'Mark pending',
      }),
    )
    expect(
      within(getCardByTitle(container, title)).getByText('Pending'),
    ).toBeTruthy()

    fireEvent.click(
      within(getCardByTitle(container, title)).getByRole('button', {
        name: `Delete ${title}`,
      }),
    )
    expect(getCards(container)).toHaveLength(2)
    expect(screen.queryByText(title)).toBeNull()
    expect(getSummaryValues(container)).toEqual(['2', '1', '1'])
  })

  it('searches, filters, resets, and shows the correct empty state', () => {
    const { container } = render(<App />)
    const search = screen.getByLabelText('Search by title')

    fireEvent.change(search, { target: { value: 'Review the React' } })
    expect(getCards(container)).toHaveLength(1)

    fireEvent.change(search, { target: { value: 'not-there' } })
    expect(getCards(container)).toHaveLength(0)
    expect(screen.getByText('No matching activities')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(getCards(container)).toHaveLength(3)

    fireEvent.click(screen.getByRole('button', { name: 'Pending' }))
    expect(getCards(container)).toHaveLength(2)

    fireEvent.click(screen.getByRole('button', { name: 'Completed' }))
    expect(getCards(container)).toHaveLength(1)

    fireEvent.click(screen.getByRole('button', { name: 'All' }))
    expect(getCards(container)).toHaveLength(3)
  })
})
