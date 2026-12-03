import { createContext, useContext } from 'react'
import type { RepoConfig } from '../types/skill'

export interface WorkspaceState {
  token: string
  config: RepoConfig
  user: string | null
  connecting: boolean
  error: string | null
  /** True while the open editor has unsaved changes. */
  dirty: boolean
  setDirty: (d: boolean) => void
  /** Returns false (after asking) if there are unsaved changes the user wants to keep. */
  confirmDiscard: () => boolean
  connect: (token: string, config: RepoConfig) => Promise<boolean>
  logout: () => void
}

export const WorkspaceContext = createContext<WorkspaceState | null>(null)

export function useWorkspace(): WorkspaceState {
  const ctx = useContext(WorkspaceContext)
  if (!ctx) throw new Error('useWorkspace must be used inside <WorkspaceProvider>')
  return ctx
}
