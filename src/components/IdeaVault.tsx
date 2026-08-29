import { formatDate } from '../lib/date'
import type { Idea } from '../types'
import { ideaScore } from './Dashboard'

interface Props {
  ideas: Idea[]
  onPromote: (idea: Idea) => void
  onArchive: (id: string) => void
  onDelete: (id: string) => void
}

export function IdeaVault({ ideas, onPromote, onArchive, onDelete }: Props) {
  const parked = ideas
    .filter((i) => i.status === 'parked')
    .sort((a, b) => ideaScore(b) - ideaScore(a))
  const others = ideas.filter((i) => i.status !== 'parked')

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="mb-3 text-lg font-semibold text-white">
          Coffre à idées ({parked.length})
        </h2>
        {parked.length === 0 ? (
          <p className="rounded-xl border border-dashed border-white/15 p-6 text-center text-sm text-white/40">
            Aucune idée en attente. Quand une nouvelle envie te traverse, capture-la depuis le
            tableau de bord au lieu de tout laisser tomber.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {parked.map((idea) => (
              <div
                key={idea.id}
                className="rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-medium text-white">{idea.title}</h3>
                    {idea.description && (
                      <p className="mt-1 text-sm text-white/60">{idea.description}</p>
                    )}
                    <p className="mt-1 text-xs text-white/30">
                      Capturée le {formatDate(idea.createdAt)}
                    </p>
                  </div>
                  <div className="shrink-0 rounded-full bg-violet-500/20 px-2.5 py-1 text-xs font-mono text-violet-200">
                    score {ideaScore(idea)}
                  </div>
                </div>

                <div className="mt-3 flex gap-4 text-xs text-white/50">
                  <span>🔥 Excitation {idea.excitement}/5</span>
                  <span>🎯 Alignement {idea.alignment}/5</span>
                  <span>⚙️ Effort {idea.effort}/5</span>
                </div>

                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => onPromote(idea)}
                    className="rounded-lg bg-violet-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-violet-400"
                  >
                    Promouvoir en projet actif
                  </button>
                  <button
                    onClick={() => onArchive(idea.id)}
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-sm text-white/70 hover:bg-white/5"
                  >
                    Archiver
                  </button>
                  <button
                    onClick={() => onDelete(idea.id)}
                    className="rounded-lg px-3 py-1.5 text-sm text-white/40 hover:bg-white/5 hover:text-rose-300"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {others.length > 0 && (
        <div>
          <h2 className="mb-3 text-lg font-semibold text-white/70">Historique</h2>
          <div className="flex flex-col gap-2">
            {others.map((idea) => (
              <div
                key={idea.id}
                className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-sm"
              >
                <span className="text-white/50">{idea.title}</span>
                <span
                  className={
                    idea.status === 'promoted'
                      ? 'text-emerald-300/70'
                      : 'text-white/30'
                  }
                >
                  {idea.status === 'promoted' ? 'promue' : 'archivée'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
