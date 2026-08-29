import { useState } from 'react'
import { formatDateTime } from '../lib/date'
import type { JournalEntry } from '../types'

interface Props {
  entries: JournalEntry[]
  onAddReflection: (note: string) => void
}

const KIND_META: Record<JournalEntry['kind'], { icon: string; label: string }> = {
  idea_captured: { icon: '💡', label: 'Idée capturée' },
  switch: { icon: '🔀', label: 'Changement de projet' },
  reflection: { icon: '📝', label: 'Réflexion' },
  completed: { icon: '🎉', label: 'Projet terminé' },
  stayed: { icon: '🚀', label: 'Nouveau départ' },
}

export function Journal({ entries, onAddReflection }: Props) {
  const [note, setNote] = useState('')

  return (
    <div className="flex flex-col gap-6">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (!note.trim()) return
          onAddReflection(note.trim())
          setNote('')
        }}
      >
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Note une réflexion, une tentation résistée, un progrès..."
          className="flex-1 rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-white outline-none focus:border-violet-400"
        />
        <button
          type="submit"
          disabled={!note.trim()}
          className="rounded-lg bg-violet-500 px-4 py-2 font-medium text-white hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Ajouter
        </button>
      </form>

      {entries.length === 0 ? (
        <p className="rounded-xl border border-dashed border-white/15 p-6 text-center text-sm text-white/40">
          Ton journal est vide pour l'instant.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {entries.map((entry) => {
            const meta = KIND_META[entry.kind]
            return (
              <div
                key={entry.id}
                className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5"
              >
                <span className="text-lg">{meta.icon}</span>
                <div className="flex-1">
                  <div className="text-sm text-white/80">{entry.note}</div>
                  <div className="mt-0.5 text-xs text-white/30">
                    {meta.label} · {formatDateTime(entry.date)}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
