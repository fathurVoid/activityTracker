export type ActivityStatus = 'pending' | 'completed'

export interface Activity {
  id: string
  title: string
  status: ActivityStatus
  createdAt: string
}

export type StatusFilter = 'all' | ActivityStatus
