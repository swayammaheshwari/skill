import type { RepoConfig, SkillFile } from '../../types/skill'
import { getFile } from '../github/contents'

const skillFilePath = (name: string) => `skills/${name}/SKILL.md`

export async function getSkill(token: string, c: RepoConfig, name: string): Promise<SkillFile> {
  const f = await getFile(token, c, skillFilePath(name))
  return { name, path: f.path, content: f.content, sha: f.sha }
}

/**
 * Read-only text of a skill. Signed in: via the API (fresh, works for private repos).
 * Anonymous: via raw.githubusercontent.com (public repos, not API-rate-limited).
 */
export async function getSkillText(token: string, c: RepoConfig, name: string): Promise<string> {
  if (token) return (await getFile(token, c, skillFilePath(name))).content
  const res = await fetch(
    `https://raw.githubusercontent.com/${c.owner}/${c.repo}/${c.branch}/${skillFilePath(name)}`,
  )
  if (!res.ok) throw new Error(res.status === 404 ? 'Skill not found.' : 'Could not load skill.')
  return res.text()
}
