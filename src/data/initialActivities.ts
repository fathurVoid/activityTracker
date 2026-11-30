import type { Activity } from '../types/activity'

// Simple starting data so the summary, filters, and status states are visible
// as soon as the application loads.
export const initialActivities: Activity[] = [
  {
    id: 'seed-1',
    title: 'Review the React component hierarchy',
    status: 'completed',
    createdAt: '2026-11-28T09:15:00.000Z',
  },
  {
    id: 'seed-2',
    title: 'Practice props and event handling',
    status: 'pending',
    createdAt: '2026-11-29T13:40:00.000Z',
  },
  {
    id: 'seed-3',
    title: 'Prepare the Activity Tracker assignment',
    status: 'pending',
    createdAt: '2026-11-30T08:05:00.000Z',
  },
]
