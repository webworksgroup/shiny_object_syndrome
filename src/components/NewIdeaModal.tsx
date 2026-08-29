import { useState } from 'react'
import { Modal } from './Modal'
import { RatingSlider } from './RatingSlider'

interface Props {
  onClose: () => void
  onSave: (title: string, description: string, excitement: number, alignment: number, effort: number) => void
}

export function NewIdeaModal({ onClose, onSave }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [excitement, setExcitement] = useState(4)
  const [alignment, setAlignment] = useState(3)
  const [effort, setEffort] = useState(3)
  const [saved, setSaved] = useState(false)

  if (saved) {
    return (
      <Modal onClose={onClose} title="Idée sécurisée ✅">
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <div className="text-4xl">🗄️</div>
          <p className="text-white/80">
            Elle est dans ton coffre à idées, à l'abri. Ton projet actuel n'a pas bougé.
          </p>
          <button
            onClick={onClose}
            className="mt-2 rounded-lg bg-violet-500 px-4 py-2 font-medium text-white hover:bg-violet-400"
          >
            Retour au projet en cours
          </button>
        </div>
      </Modal>
    )
  }

  return (
    <Modal onClose={onClose} title="✨ Nouvelle idée brillante">
      <p className="mb-4 text-sm text-white/60">
        Capture-la maintenant, évalue-la à froid plus tard. On ne change pas de projet sur un
        coup de tête.
      </p>
      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault()
          if (!title.trim()) return
          onSave(title.trim(), description.trim(), excitement, alignment, effort)
          setSaved(true)
        }}
      >
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-white/80">De quoi s'agit-il ?</span>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex : Une extension Chrome pour..."
            className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-white outline-none focus:border-violet-400"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-white/80">
            Détails <span className="text-white/40">(optionnel)</span>
          </span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="resize-none rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-white outline-none focus:border-violet-400"
          />
        </label>

        <div className="flex flex-col gap-3 rounded-lg border border-white/10 bg-black/20 p-3">
          <RatingSlider
            label="Excitation ressentie"
            value={excitement}
            onChange={setExcitement}
          />
          <RatingSlider
            label="Alignement avec ta mission long terme"
            value={alignment}
            onChange={setAlignment}
          />
          <RatingSlider label="Effort estimé" value={effort} onChange={setEffort} />
        </div>

        <button
          type="submit"
          disabled={!title.trim()}
          className="rounded-lg bg-violet-500 px-4 py-2.5 font-medium text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Mettre au coffre
        </button>
      </form>
    </Modal>
  )
}
