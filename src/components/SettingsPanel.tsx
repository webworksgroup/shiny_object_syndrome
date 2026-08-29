import { useRef, useState } from 'react'

interface Props {
  defaultCommitmentDays: number
  onUpdateDefault: (days: number) => void
  onExport: () => string
  onImport: (json: string) => void
  onReset: () => void
}

export function SettingsPanel({
  defaultCommitmentDays,
  onUpdateDefault,
  onExport,
  onImport,
  onReset,
}: Props) {
  const [days, setDays] = useState(defaultCommitmentDays)
  const [confirmReset, setConfirmReset] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)

  function handleExport() {
    const blob = new Blob([onExport()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `focus-export-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        onImport(String(reader.result))
      } catch {
        alert("Fichier invalide, l'import a échoué.")
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <h3 className="mb-2 font-medium text-white">Engagement par défaut</h3>
        <p className="mb-3 text-sm text-white/50">
          Durée minimale proposée pour chaque nouveau projet.
        </p>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={14}
            max={180}
            step={1}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            onMouseUp={() => onUpdateDefault(days)}
            onTouchEnd={() => onUpdateDefault(days)}
            className="flex-1 accent-violet-400"
          />
          <span className="w-16 shrink-0 text-right font-mono text-white">{days} j</span>
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <h3 className="mb-2 font-medium text-white">Données</h3>
        <p className="mb-3 text-sm text-white/50">
          Tout est stocké localement dans ton navigateur. Exporte régulièrement pour ne rien
          perdre.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleExport}
            className="rounded-lg border border-white/15 px-3 py-1.5 text-sm text-white hover:bg-white/5"
          >
            Exporter (.json)
          </button>
          <button
            onClick={() => fileInput.current?.click()}
            className="rounded-lg border border-white/15 px-3 py-1.5 text-sm text-white hover:bg-white/5"
          >
            Importer
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={handleImportFile}
          />
        </div>
      </div>

      <div className="rounded-xl border border-rose-400/20 bg-rose-400/5 p-4">
        <h3 className="mb-2 font-medium text-rose-200">Zone dangereuse</h3>
        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="rounded-lg border border-rose-400/40 px-3 py-1.5 text-sm text-rose-300 hover:bg-rose-400/10"
          >
            Réinitialiser toutes les données
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-sm text-rose-200">Es-tu sûr·e ? Action irréversible.</span>
            <button
              onClick={() => {
                onReset()
                setConfirmReset(false)
              }}
              className="rounded-lg bg-rose-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-rose-400"
            >
              Confirmer
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="rounded-lg px-3 py-1.5 text-sm text-white/60 hover:bg-white/5"
            >
              Annuler
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
