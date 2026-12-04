const API = 'https://api.github.com'

export type GitHubErrorKind = 'auth' | 'forbidden' | 'not_found' | 'conflict' | 'other'

export class GitHubError extends Error {
  status: number
  kind: GitHubErrorKind
  constructor(status: number, message: string) {
    super(message)
    this.name = 'GitHubError'
    this.status = status
    this.kind = classify(status)
  }
}

function classify(status: number): GitHubErrorKind {
  if (status === 401) return 'auth'
  if (status === 403) return 'forbidden'
  if (status === 404) return 'not_found'
  if (status === 409 || status === 422) return 'conflict'
  return 'other'
}

const FRIENDLY: Record<GitHubErrorKind, string> = {
  auth: 'Token rejected. Check that it is valid and not expired.',
  forbidden: 'Access denied or rate-limited. Try again later, or sign in with a token for a higher limit.',
  not_found: 'Not found. Check owner/repo/branch and that the token can access this repo.',
  conflict: 'The file changed remotely (or already exists). Reload and try again.',
  other: 'GitHub request failed.',
}

export async function githubFetch<T>(
  token: string,
  path: string,
  init: { method?: string; body?: unknown } = {},
): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    method: init.method ?? 'GET',
    headers: {
      Accept: 'application/vnd.github+json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      'X-GitHub-Api-Version': '2022-11-28',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
  })
  if (!res.ok) {
    let detail = ''
    try {
      detail = ((await res.json()) as { message?: string }).message ?? ''
    } catch {
      /* ignore */
    }
    const kind = classify(res.status)
    throw new GitHubError(res.status, `${FRIENDLY[kind]}${detail ? ` (${detail})` : ''}`)
  }
  return (res.status === 204 ? undefined : await res.json()) as T
}
