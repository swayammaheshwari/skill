import { githubFetch } from './client'

export interface GitHubUser {
  login: string
  avatar_url: string
}

export interface GitHubRepo {
  full_name: string
  private: boolean
  default_branch: string
}

export const getUser = (token: string) => githubFetch<GitHubUser>(token, '/user')

export const getRepo = (token: string, owner: string, repo: string) =>
  githubFetch<GitHubRepo>(token, `/repos/${owner}/${repo}`)
