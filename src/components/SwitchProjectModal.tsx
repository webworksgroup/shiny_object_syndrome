import { useState } from 'react'
import { daysSince } from '../lib/date'
import type { Idea, Project } from '../types'
import { Modal } from './Modal'

interface Props {
  idea: Idea
  activeProject: Project | null
  defaultCommitmentDays: number
  onClose: () => void
  onConfirm: (commitmentDays: number, reason: string) => void
}

export function SwitchProjectModal({
  idea,
  activeProject,
  defaultCommitmentDays,
  onClose,
  onConfirm,
}: Props) {
  const daysIn = activeProject ? daysSince(activeProject.startedAt) : 0
  const commitmentMet = !activeProject || daysIn >= activeProject.commitmentDays
  const daysLeft = activeProject ? Math.max(0, activeProject.commitmentDays - daysIn) : 0

  const [checks, setChecks] = useState({
    stillExcited: false,
    betterThanCurrent: false,
    readyToCommit: false,
  })
  const [reason, setReason] = useState('')
  const [commitmentDays, setCommitmentDays] = useState(defaultCommitmentDays)

  const allChecked = Object.values(checks).every(Boolean)

  return (
    <Modal onClose={onClose} title="⏸️ Avant de changer de cap...">
      <div className="flex flex-col gap-4">
        {activeProject && !commitmentMet && (
          <div className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-sm text-amber-200">
            Tu es sur <strong>{activeProject.title}</strong> depuis {daysIn} jour(s), sur les{' '}
            {activeProject.commitmentDays} promis. Il reste {daysLeft} jour(s) avant la fin de
            ton engagement.
          </div>
        )}

        <p className="text-sm text-white/60">
          Coche honnêtement chaque point avant de promouvoir <strong>« {idea.title} »</strong> en
          projet actif :
        </p>

        <div className="flex flex-col gap-2">
          <CheckRow
            checked={checks.stillExcited}
            onToggle={() => setChecks((c) => ({ ...c, stillExcited: !c.stillExcited }))}
            label="Cette idée m'excite encore autant que le jour où je l'ai notée."
          />
          <CheckRow
            checked={checks.betterThanCurrent}
            onToggle={() => setChecks((c) => ({ ...c, betterThanCurrent: !c.betterThanCurrent }))}
            label="J'ai comparé objectivement avec mon projet actuel, et celle-ci est réellement plus prometteuse."
          />
          <CheckRow
            checked={checks.readyToCommit}
            onToggle={() => setChecks((c) => ({ ...c, readyToCommit: !c.readyToCommit }))}
            label="Je suis prêt·e à m'engager sur ce nouveau projet aussi longtemps que sur le précédent."
          />
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-white/80">
            Pourquoi ce changement, maintenant ? <span className="text-white/40">(optionnel)</span>
          </span>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={2}
            className="resize-none rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-white outline-none focus:border-violet-400"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-white/80">
            Nouvel engagement minimum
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
            <span className="w-16 shrink-0 text-right font-mono text-white">
              {commitmentDays} j
            </span>
          </div>
        </label>

        <button
          disabled={!allChecked}
          onClick={() => onConfirm(commitmentDays, reason.trim())}
          className="rounded-lg bg-rose-500 px-4 py-2.5 font-medium text-white transition hover:bg-rose-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {activeProject ? 'Abandonner le projet actuel et basculer' : 'Démarrer ce projet'}
        </button>
        <button
          onClick={onClose}
          className="rounded-lg border border-white/15 px-4 py-2 text-sm text-white/70 hover:bg-white/5"
        >
          Rester concentré·e sur mon projet actuel
        </button>
      </div>
    </Modal>
  )
}

function CheckRow({
  checked,
  onToggle,
  label,
}: {
  checked: boolean
  onToggle: () => void
  label: string
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-white/10 bg-black/20 p-2.5 text-sm hover:bg-black/30">
      <input
        type="checkbox"
        checked={checked}
        onChange={onToggle}
        className="mt-0.5 accent-violet-400"
      />
      <span className="text-white/80">{label}</span>
    </label>
  )
}
