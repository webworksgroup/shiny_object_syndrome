import { useState } from 'react'

interface Props {
  defaultCommitmentDays: number
  onStart: (title: string, description: string, commitmentDays: number) => void
}

export function Onboarding({ defaultCommitmentDays, onStart }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [commitmentDays, setCommitmentDays] = useState(defaultCommitmentDays)

  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-12">
      <div className="mb-8 text-center">
        <div className="mb-3 text-4xl">🎯</div>
        <h1 className="text-2xl font-semibold text-white">Un seul projet à la fois</h1>
        <p className="mt-2 text-white/60">
          Dis-nous sur quoi tu te concentres en ce moment. Les nouvelles idées auront leur
          propre coffre — elles n'interrompront plus ce projet.
        </p>
      </div>

      <form
        className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6"
        onSubmit={(e) => {
          e.preventDefault()
          if (!title.trim()) return
          onStart(title.trim(), description.trim(), commitmentDays)
        }}
      >
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-white/80">Nom du projet</span>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex : Lancer mon SaaS de facturation"
            className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-white outline-none focus:border-violet-400"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-white/80">
            Description <span className="text-white/40">(optionnel)</span>
          </span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Pourquoi ce projet, quel est l'objectif ?"
            className="resize-none rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-white outline-none focus:border-violet-400"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-white/80">
            Engagement minimum avant de pouvoir changer de projet
          </span>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={14}
              max={180}
              step={1}
              value={commitmentDays}
              onChange={(e) => setCommitmentDays(Number(e.target.value))}
              className="flex-1 accent-violet-400"
            />
            <span className="w-20 shrink-0 text-right font-mono text-white">
              {commitmentDays} j
            </span>
          </div>
          <span className="text-xs text-white/40">
            Tu pourras toujours forcer un changement avant, mais ce sera marqué comme tel.
          </span>
        </label>

        <button
          type="submit"
          disabled={!title.trim()}
          className="mt-2 rounded-lg bg-violet-500 px-4 py-2.5 font-medium text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Commencer à me concentrer
        </button>
      </form>
    </div>
  )
}
