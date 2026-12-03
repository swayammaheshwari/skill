import type { RepoConfig } from '../../types/skill'
import { decodeBase64, encodeBase64 } from '../../utils/base64'
import { githubFetch, GitHubError } from './client'

export interface ContentEntry {
  name: string
  path: string
  sha: string
  type: 'file' | 'dir'
}

interface FileResponse extends ContentEntry {
  content: string
  encoding: string
}

const base = (c: RepoConfig) => `/repos/${c.owner}/${c.repo}/contents`
const encodePath = (p: string) => p.split('/').map(encodeURIComponent).join('/')

export async function listDir(token: string, c: RepoConfig, path: string): Promise<ContentEntry[]> {
  try {
    return await githubFetch<ContentEntry[]>(
      token,
      `${base(c)}/${encodePath(path)}?ref=${encodeURIComponent(c.branch)}`,
    )
  } catch (e) {
    if (e instanceof GitHubError && e.kind === 'not_found') return []
    throw e
  }
}

export async function getFile(token: string, c: RepoConfig, path: string) {
  const f = await githubFetch<FileResponse>(
    token,
    `${base(c)}/${encodePath(path)}?ref=${encodeURIComponent(c.branch)}`,
  )
  return { path: f.path, sha: f.sha, content: decodeBase64(f.content) }
}

/** Create (no sha) or update (sha required) a file. */
export function putFile(
  token: string,
  c: RepoConfig,
  path: string,
  content: string,
  message: string,
  sha?: string,
) {
  return githubFetch<{ content: { sha: string } }>(token, `${base(c)}/${encodePath(path)}`, {
    method: 'PUT',
    body: { message, content: encodeBase64(content), branch: c.branch, ...(sha ? { sha } : {}) },
  })
}

export function deleteFile(token: string, c: RepoConfig, path: string, message: string, sha: string) {
  return githubFetch<unknown>(token, `${base(c)}/${encodePath(path)}`, {
    method: 'DELETE',
    body: { message, sha, branch: c.branch },
  })
}
