import { computeChallenges, computeStreaks } from '../lib/challenges'
import type { AppState } from '../types'

interface Props {
  state: AppState
}

export function Stats({ state }: Props) {
  const { projects, ideas, journal } = state
  const { currentStreak, longestStreak } = computeStreaks(state)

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

  const challenges = computeChallenges(state)

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="text-2xl font-semibold text-white">{c.value}</div>
            <div className="mt-1 text-sm text-white/70">{c.label}</div>
            <div className="text-xs text-white/30">{c.hint}</div>
          </div>
        ))}
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-white">Badges</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {challenges.map((c) => (
            <div
              key={c.id}
              className={`rounded-xl border p-4 transition ${
                c.achieved
                  ? 'border-violet-400/30 bg-violet-500/10'
                  : 'border-white/10 bg-white/[0.02] opacity-60'
              }`}
            >
              <div className="text-2xl">{c.icon}</div>
              <div className="mt-1.5 font-medium text-white">{c.title}</div>
              <div className="mt-0.5 text-xs text-white/50">{c.description}</div>
              {c.progressLabel && (
                <div className="mt-2 font-mono text-xs text-white/40">{c.progressLabel}</div>
              )}
              {c.achieved && (
                <div className="mt-2 text-xs font-medium text-violet-300">Atteint ✓</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
