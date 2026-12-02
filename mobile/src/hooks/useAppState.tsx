import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { loadState, saveState, uid } from '../lib/storage'
import { emptyState } from '../types'
import type { AppState, Idea, JournalEntry, Project } from '../types'

interface AppStateContextValue {
  state: AppState
  loading: boolean
  activeProject: Project | null
  startProject: (title: string, description: string, commitmentDays: number) => void
  captureIdea: (
    title: string,
    description: string,
    excitement: number,
    alignment: number,
    effort: number,
  ) => void
  archiveIdea: (id: string) => void
  deleteIdea: (id: string) => void
  completeProject: (id: string) => void
  switchToIdea: (ideaId: string, commitmentDays: number, reason: string) => void
  addReflection: (note: string) => void
  updateDefaultCommitment: (days: number) => void
  resetAll: () => void
  exportData: () => string
  importData: (json: string) => void
}

const AppStateContext = createContext<AppStateContextValue | null>(null)

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(emptyState)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    loadState().then((s) => {
      if (mounted) {
        setState(s)
        setLoading(false)
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (!loading) saveState(state)
  }, [state, loading])

  const activeProject = useMemo(
    () => state.projects.find((p) => p.status === 'active') ?? null,
    [state.projects],
  )

  function log(kind: JournalEntry['kind'], note: string) {
    const entry: JournalEntry = { id: uid(), date: new Date().toISOString(), kind, note }
    setState((s) => ({ ...s, journal: [entry, ...s.journal] }))
  }

  function startProject(title: string, description: string, commitmentDays: number) {
    const project: Project = {
      id: uid(),
      title,
      description,
      startedAt: new Date().toISOString(),
      commitmentDays,
      status: 'active',
    }
    setState((s) => ({ ...s, projects: [...s.projects, project] }))
    log('stayed', `Nouveau projet démarré : "${title}"`)
  }

  function captureIdea(
    title: string,
    description: string,
    excitement: number,
    alignment: number,
    effort: number,
  ) {
    const idea: Idea = {
      id: uid(),
      title,
      description,
      createdAt: new Date().toISOString(),
      excitement,
      alignment,
      effort,
      status: 'parked',
    }
    setState((s) => ({ ...s, ideas: [idea, ...s.ideas] }))
    log('idea_captured', `Idée mise au coffre : "${title}"`)
  }

  function archiveIdea(id: string) {
    setState((s) => ({
      ...s,
      ideas: s.ideas.map((i) => (i.id === id ? { ...i, status: 'archived' } : i)),
    }))
  }

  function deleteIdea(id: string) {
    setState((s) => ({ ...s, ideas: s.ideas.filter((i) => i.id !== id) }))
  }

  function completeProject(id: string) {
    const project = state.projects.find((p) => p.id === id)
    setState((s) => ({
      ...s,
      projects: s.projects.map((p) =>
        p.id === id ? { ...p, status: 'completed', endedAt: new Date().toISOString() } : p,
      ),
    }))
    if (project) log('completed', `Projet terminé : "${project.title}" 🎉`)
  }

  function switchToIdea(ideaId: string, commitmentDays: number, reason: string) {
    const idea = state.ideas.find((i) => i.id === ideaId)
    if (!idea) return
    const now = new Date().toISOString()
    setState((s) => ({
      ...s,
      projects: [
        ...s.projects.map((p): Project =>
          p.status === 'active' ? { ...p, status: 'abandoned', endedAt: now } : p,
        ),
        {
          id: uid(),
          title: idea.title,
          description: idea.description,
          startedAt: now,
          commitmentDays,
          status: 'active',
        } satisfies Project,
      ],
      ideas: s.ideas.map((i) => (i.id === ideaId ? { ...i, status: 'promoted' } : i)),
    }))
    log('switch', `Changement de cap vers "${idea.title}"${reason ? ` — ${reason}` : ''}`)
  }

  function addReflection(note: string) {
    log('reflection', note)
  }

  function updateDefaultCommitment(days: number) {
    setState((s) => ({ ...s, defaultCommitmentDays: days }))
  }

  function resetAll() {
    setState({ projects: [], ideas: [], journal: [], defaultCommitmentDays: 90 })
  }

  function exportData(): string {
    return JSON.stringify(state, null, 2)
  }

  function importData(json: string) {
    const parsed = JSON.parse(json) as AppState
    setState(parsed)
  }

  const value: AppStateContextValue = {
    state,
    loading,
    activeProject,
    startProject,
    captureIdea,
    archiveIdea,
    deleteIdea,
    completeProject,
    switchToIdea,
    addReflection,
    updateDefaultCommitment,
    resetAll,
    exportData,
    importData,
  }

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used within an AppStateProvider')
  return ctx
}
