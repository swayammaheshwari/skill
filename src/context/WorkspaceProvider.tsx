import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { clearToken, loadConfig, loadToken, saveConfig, saveToken } from '../services/auth'
import { getRepo, getUser } from '../services/github/repositories'
import type { RepoConfig } from '../types/skill'
import { WorkspaceContext, type WorkspaceState } from './workspace'

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState(loadToken)
  const [config, setConfig] = useState<RepoConfig>(loadConfig)
  const [user, setUser] = useState<string | null>(null)
  const [connecting, setConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [dirty, setDirty] = useState(false)
  const dirtyRef = useRef(false)

  const updateDirty = useCallback((d: boolean) => {
    dirtyRef.current = d
    setDirty(d)
  }, [])

  const confirmDiscard = useCallback(
    () => !dirtyRef.current || window.confirm('You have unsaved changes. Discard them?'),
    [],
  )

  const connect = useCallback(async (t: string, c: RepoConfig) => {
    setConnecting(true)
    setError(null)
    try {
      const u = await getUser(t)
      await getRepo(t, c.owner, c.repo)
      saveToken(t)
      saveConfig(c)
      setToken(t)
      setConfig(c)
      setUser(u.login)
      return true
    } catch (e) {
      setUser(null)
      setError(e instanceof Error ? e.message : 'Could not connect.')
      return false
    } finally {
      setConnecting(false)
    }
  }, [])

  const logout = useCallback(() => {
    clearToken()
    setToken('')
    setUser(null)
    updateDirty(false)
  }, [updateDirty])

  // Re-validate a token restored from sessionStorage on first load.
  useEffect(() => {
    const t = loadToken()
    if (t) void connect(t, loadConfig())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Warn on tab close with unsaved edits.
  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => {
      if (dirtyRef.current) e.preventDefault()
    }
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [])

  const value = useMemo<WorkspaceState>(
    () => ({ token, config, user, connecting, error, dirty, setDirty: updateDirty, confirmDiscard, connect, logout }),
    [token, config, user, connecting, error, dirty, updateDirty, confirmDiscard, connect, logout],
  )
  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
}
