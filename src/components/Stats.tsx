import { daysSince } from '../lib/date'
import type { AppState } from '../types'

interface Props {
  state: AppState
}

export function Stats({ state }: Props) {
  const { projects, ideas, journal } = state

  const active = projects.find((p) => p.status === 'active')
  const currentStreak = active ? daysSince(active.startedAt) : 0

  const finished = projects.filter((p) => p.endedAt)
  const longestStreak = finished.reduce((max, p) => {
    const d = Math.floor(
      (new Date(p.endedAt!).getTime() - new Date(p.startedAt).getTime()) / (1000 * 60 * 60 * 24),
    )
    return Math.max(max, d)
  }, currentStreak)

  const switches = journal.filter((j) => j.kind === 'switch').length
  const completed = projects.filter((p) => p.status === 'completed').length
  const abandoned = projects.filter((p) => p.status === 'abandoned').length
  const ideasParked = ideas.filter((i) => i.status === 'parked').length
  const ideasArchived = ideas.filter((i) => i.status === 'archived').length
  const ideasPromoted = ideas.filter((i) => i.status === 'promoted').length

  const cards = [
    { label: 'Streak actuel', value: `${currentStreak} j`, hint: 'sur le projet en cours' },
    { label: 'Meilleur streak', value: `${longestStreak} j`, hint: 'record personnel' },
    { label: 'Projets terminés', value: completed, hint: '🎉 objectif atteint' },
    { label: 'Changements de cap', value: switches, hint: 'projets abandonnés avant terme' },
    { label: 'Idées au coffre', value: ideasParked, hint: 'en attente' },
    { label: 'Idées promues', value: ideasPromoted, hint: 'devenues un projet' },
    { label: 'Idées archivées', value: ideasArchived, hint: 'laissées de côté sciemment' },
    { label: 'Projets abandonnés', value: abandoned, hint: 'total historique' },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {cards.map((c) => (
        <div key={c.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="text-2xl font-semibold text-white">{c.value}</div>
          <div className="mt-1 text-sm text-white/70">{c.label}</div>
          <div className="text-xs text-white/30">{c.hint}</div>
        </div>
      ))}
    </div>
  )
}
