import { daysSince, formatDate } from '../lib/date'
import { needsWeeklyReflectionNudge } from '../lib/challenges'
import type { Idea, JournalEntry, Project } from '../types'

interface Props {
  project: Project
  ideaCount: number
  journal: JournalEntry[]
  onNewIdea: () => void
  onComplete: () => void
  onOpenJournal: () => void
}

export function Dashboard({
  project,
  ideaCount,
  journal,
  onNewIdea,
  onComplete,
  onOpenJournal,
}: Props) {
  const daysIn = daysSince(project.startedAt)
  const progress = Math.min(100, Math.round((daysIn / project.commitmentDays) * 100))
  const commitmentMet = daysIn >= project.commitmentDays

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/10 to-transparent p-6">
        <div className="mb-1 text-xs font-medium uppercase tracking-wide text-violet-300/80">
          Projet actif
        </div>
        <h1 className="text-2xl font-semibold text-white">{project.title}</h1>
        {project.description && (
          <p className="mt-2 text-white/60">{project.description}</p>
        )}

        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between text-sm text-white/60">
            <span>
              Jour {daysIn} depuis le {formatDate(project.startedAt)}
            </span>
            <span>
              {commitmentMet
                ? 'Engagement tenu ✅'
                : `${project.commitmentDays - daysIn} j restants`}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={onNewIdea}
            className="rounded-lg bg-violet-500 px-4 py-2 font-medium text-white transition hover:bg-violet-400"
          >
            ✨ J'ai une nouvelle idée
          </button>
          {commitmentMet && (
            <button
              onClick={onComplete}
              className="rounded-lg border border-emerald-400/40 px-4 py-2 font-medium text-emerald-300 transition hover:bg-emerald-400/10"
            >
              🎉 Marquer comme terminé
            </button>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/60">
        Tu as <strong className="text-white">{ideaCount}</strong> idée(s) en attente dans ton
        coffre. Elles ne partent nulle part — regarde-les quand ce projet sera terminé.
      </div>

      {needsWeeklyReflectionNudge(journal) && (
        <button
          onClick={onOpenJournal}
          className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-left text-sm text-white/50 transition hover:bg-white/5"
        >
          📝 Pas encore de réflexion notée cette semaine — deux lignes suffisent.
        </button>
      )}
    </div>
  )
}

export function ideaScore(idea: Idea): number {
  return idea.excitement + idea.alignment - idea.effort
}
