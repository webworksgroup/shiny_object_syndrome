export type IdeaStatus = 'parked' | 'promoted' | 'archived'

export interface Idea {
  id: string
  title: string
  description: string
  createdAt: string
  excitement: number
  alignment: number
  effort: number
  status: IdeaStatus
}

export type ProjectStatus = 'active' | 'completed' | 'abandoned'

export interface Project {
  id: string
  title: string
  description: string
  startedAt: string
  commitmentDays: number
  status: ProjectStatus
  endedAt?: string
}

export type JournalKind = 'idea_captured' | 'switch' | 'reflection' | 'completed' | 'stayed'

export interface JournalEntry {
  id: string
  date: string
  kind: JournalKind
  note: string
}

export interface AppState {
  projects: Project[]
  ideas: Idea[]
  journal: JournalEntry[]
  defaultCommitmentDays: number
}

export const emptyState: AppState = {
  projects: [],
  ideas: [],
  journal: [],
  defaultCommitmentDays: 90,
}
