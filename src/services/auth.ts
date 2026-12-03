import type { RepoConfig } from '../types/skill'

const TOKEN_KEY = 'skill-workspace.token'
const CONFIG_KEY = 'skill-workspace.config'

export const DEFAULT_CONFIG: RepoConfig = { owner: 'swayammaheshwari', repo: 'skill', branch: 'main' }

// Token: sessionStorage only (cleared when the tab closes). Never localStorage.
export function loadToken(): string {
  try {
    return sessionStorage.getItem(TOKEN_KEY) ?? ''
  } catch {
    return ''
  }
}
export function saveToken(token: string) {
  try {
    sessionStorage.setItem(TOKEN_KEY, token)
  } catch {
    /* in-memory only */
  }
}
export function clearToken() {
  try {
    sessionStorage.removeItem(TOKEN_KEY)
  } catch {
    /* ignore */
  }
}

// Repo config is not secret, so a convenience copy in localStorage is fine.
export function loadConfig(): RepoConfig {
  try {
    const raw = localStorage.getItem(CONFIG_KEY)
    if (raw) return { ...DEFAULT_CONFIG, ...(JSON.parse(raw) as Partial<RepoConfig>) }
  } catch {
    /* ignore */
  }
  return DEFAULT_CONFIG
}
export function saveConfig(c: RepoConfig) {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(c))
  } catch {
    /* ignore */
  }
}
