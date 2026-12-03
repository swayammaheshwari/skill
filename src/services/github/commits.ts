import type { RepoConfig } from '../../types/skill'
import { githubFetch } from './client'

export interface CommitInfo {
  sha: string
  html_url: string
  commit: { message: string; author: { name: string; date: string } }
}

export const listCommits = (token: string, c: RepoConfig, path: string, perPage = 20) =>
  githubFetch<CommitInfo[]>(
    token,
    `/repos/${c.owner}/${c.repo}/commits?sha=${encodeURIComponent(c.branch)}&path=${encodeURIComponent(path)}&per_page=${perPage}`,
  )
