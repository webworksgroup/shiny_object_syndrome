import { daysSince, weekKey } from './date'
import type { AppState, JournalEntry } from '../types'

export interface Streaks {
  currentStreak: number
  longestStreak: number
}

export function computeStreaks(state: AppState): Streaks {
  const active = state.projects.find((p) => p.status === 'active')
  const currentStreak = active ? daysSince(active.startedAt) : 0

  const finished = state.projects.filter((p) => p.endedAt)
  const longestStreak = finished.reduce((max, p) => {
    const d = Math.floor(
      (new Date(p.endedAt!).getTime() - new Date(p.startedAt).getTime()) / (1000 * 60 * 60 * 24),
    )
    return Math.max(max, d)
  }, currentStreak)

  return { currentStreak, longestStreak }
}

export const RESISTANCE_MILESTONES = [7, 30, 60, 90] as const

export interface Challenge {
  id: string
  icon: string
  title: string
  description: string
  achieved: boolean
  progressLabel?: string
}

function longestWeeklyReflectionRun(journal: JournalEntry[]): number {
  const weeks = new Set(journal.filter((j) => j.kind === 'reflection').map((j) => weekKey(j.date)))
  if (weeks.size === 0) return 0
  const sorted = Array.from(weeks)
    .map((w) => new Date(w).getTime())
    .sort((a, b) => a - b)

  let best = 1
  let current = 1
  for (let i = 1; i < sorted.length; i++) {
    const diffDays = Math.round((sorted[i] - sorted[i - 1]) / (1000 * 60 * 60 * 24))
    current = diffDays === 7 ? current + 1 : 1
    best = Math.max(best, current)
  }
  return best
}

export function needsWeeklyReflectionNudge(journal: JournalEntry[]): boolean {
  const today = new Date()
  const day = today.getDay() // 0 = dimanche ... 6 = samedi
  const lateInWeek = day === 0 || day >= 5
  if (!lateInWeek) return false
  const thisWeek = weekKey(today.toISOString())
  return !journal.some((j) => j.kind === 'reflection' && weekKey(j.date) === thisWeek)
}

export function computeChallenges(state: AppState): Challenge[] {
  const { currentStreak, longestStreak } = computeStreaks(state)

  const nonPromotedIdeas = state.ideas.filter((i) => i.status !== 'promoted')
  const oldestNonPromotedDays = nonPromotedIdeas.reduce(
    (max, i) => Math.max(max, daysSince(i.createdAt)),
    0,
  )
  const ideeRefroidie: Challenge = {
    id: 'idee-refroidie',
    icon: '🧊',
    title: 'Idée refroidie',
    description: "Une idée a passé 14 jours au coffre sans être promue en projet actif.",
    achieved: oldestNonPromotedDays >= 14,
  }
  if (!ideeRefroidie.achieved && nonPromotedIdeas.length > 0) {
    ideeRefroidie.progressLabel = `${oldestNonPromotedDays}/14 j`
  }

  const archivedCount = state.ideas.filter((i) => i.status === 'archived').length
  const archiviste: Challenge = {
    id: 'archiviste',
    icon: '🗄️',
    title: 'Archiviste',
    description: 'Archiver 3 idées plutôt que céder à la tentation de les promouvoir.',
    achieved: archivedCount >= 3,
    progressLabel: archivedCount < 3 ? `${archivedCount}/3` : undefined,
  }

  const resistance: Challenge[] = RESISTANCE_MILESTONES.map((days) => ({
    id: `resistance-${days}`,
    icon: '🛡️',
    title: `Résistance ${days} jours`,
    description: `${days} jours sans changer de cap sur un projet.`,
    achieved: longestStreak >= days,
    progressLabel: longestStreak < days ? `${currentStreak}/${days} j` : undefined,
  }))

  const bestWeeklyRun = longestWeeklyReflectionRun(state.journal)
  const rituelHebdo: Challenge = {
    id: 'rituel-hebdo',
    icon: '📝',
    title: 'Rituel hebdo',
    description: 'Noter au moins une réflexion dans le journal, 3 semaines de suite.',
    achieved: bestWeeklyRun >= 3,
    progressLabel: bestWeeklyRun < 3 ? `${bestWeeklyRun}/3 semaines` : undefined,
  }

  const sprintTermine: Challenge = {
    id: 'sprint-termine',
    icon: '🎯',
    title: 'Sprint terminé',
    description: 'Mener un projet jusqu\'à son terme.',
    achieved: state.projects.some((p) => p.status === 'completed'),
  }

  return [ideeRefroidie, archiviste, ...resistance, rituelHebdo, sprintTermine]
}
