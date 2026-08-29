import { useState } from 'react'
import { Dashboard } from './components/Dashboard'
import { IdeaVault } from './components/IdeaVault'
import { Journal } from './components/Journal'
import { NewIdeaModal } from './components/NewIdeaModal'
import { Onboarding } from './components/Onboarding'
import { SettingsPanel } from './components/SettingsPanel'
import { Stats } from './components/Stats'
import { SwitchProjectModal } from './components/SwitchProjectModal'
import { useAppState } from './hooks/useAppState'
import type { Idea } from './types'

type Tab = 'dashboard' | 'vault' | 'journal' | 'stats' | 'settings'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Tableau de bord', icon: '🎯' },
  { id: 'vault', label: 'Coffre à idées', icon: '💡' },
  { id: 'journal', label: 'Journal', icon: '📝' },
  { id: 'stats', label: 'Stats', icon: '📊' },
  { id: 'settings', label: 'Réglages', icon: '⚙️' },
]

function App() {
  const app = useAppState()
  const [tab, setTab] = useState<Tab>('dashboard')
  const [showNewIdea, setShowNewIdea] = useState(false)
  const [switchIdea, setSwitchIdea] = useState<Idea | null>(null)

  const parkedCount = app.state.ideas.filter((i) => i.status === 'parked').length

  if (!app.activeProject) {
    return (
      <>
        <Onboarding
          defaultCommitmentDays={app.state.defaultCommitmentDays}
          onStart={app.startProject}
        />
        {parkedCount > 0 && (
          <div className="mx-auto -mt-6 mb-10 max-w-xl px-6">
            <button
              onClick={() => setTab('vault')}
              className="w-full rounded-lg border border-white/15 px-4 py-2 text-sm text-white/70 hover:bg-white/5"
            >
              Ou choisis parmi tes {parkedCount} idée(s) en attente →
            </button>
          </div>
        )}
        {tab === 'vault' && (
          <div className="mx-auto max-w-xl px-6 pb-16">
            <IdeaVault
              ideas={app.state.ideas}
              onPromote={(idea) => setSwitchIdea(idea)}
              onArchive={app.archiveIdea}
              onDelete={app.deleteIdea}
            />
          </div>
        )}
        {switchIdea && (
          <SwitchProjectModal
            idea={switchIdea}
            activeProject={null}
            defaultCommitmentDays={app.state.defaultCommitmentDays}
            onClose={() => setSwitchIdea(null)}
            onConfirm={(commitmentDays, reason) => {
              app.switchToIdea(switchIdea.id, commitmentDays, reason)
              setSwitchIdea(null)
              setTab('dashboard')
            }}
          />
        )}
      </>
    )
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <div className="flex shrink-0 items-center gap-2 whitespace-nowrap font-semibold text-white">
            <span>🪩</span>
            <span className="hidden sm:inline">Objet Brillant</span>
          </div>
          <nav className="flex flex-wrap justify-end gap-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-lg px-3 py-1.5 text-sm whitespace-nowrap transition ${
                  tab === t.id
                    ? 'bg-violet-500/20 text-violet-200'
                    : 'text-white/50 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="mr-1">{t.icon}</span>
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-8">
        {tab === 'dashboard' && (
          <Dashboard
            project={app.activeProject}
            ideaCount={parkedCount}
            journal={app.state.journal}
            onNewIdea={() => setShowNewIdea(true)}
            onComplete={() => app.completeProject(app.activeProject!.id)}
            onOpenJournal={() => setTab('journal')}
          />
        )}
        {tab === 'vault' && (
          <IdeaVault
            ideas={app.state.ideas}
            onPromote={(idea) => setSwitchIdea(idea)}
            onArchive={app.archiveIdea}
            onDelete={app.deleteIdea}
          />
        )}
        {tab === 'journal' && (
          <Journal entries={app.state.journal} onAddReflection={app.addReflection} />
        )}
        {tab === 'stats' && <Stats state={app.state} />}
        {tab === 'settings' && (
          <SettingsPanel
            defaultCommitmentDays={app.state.defaultCommitmentDays}
            onUpdateDefault={app.updateDefaultCommitment}
            onExport={app.exportData}
            onImport={app.importData}
            onReset={app.resetAll}
          />
        )}
      </main>

      {showNewIdea && (
        <NewIdeaModal onClose={() => setShowNewIdea(false)} onSave={app.captureIdea} />
      )}

      {switchIdea && (
        <SwitchProjectModal
          idea={switchIdea}
          activeProject={app.activeProject}
          defaultCommitmentDays={app.state.defaultCommitmentDays}
          onClose={() => setSwitchIdea(null)}
          onConfirm={(commitmentDays, reason) => {
            app.switchToIdea(switchIdea.id, commitmentDays, reason)
            setSwitchIdea(null)
            setTab('dashboard')
          }}
        />
      )}
    </div>
  )
}

export default App
