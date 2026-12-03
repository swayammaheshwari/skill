import type { RepoConfig, SkillSummary } from '../../types/skill'
import { listDir } from '../github/contents'

export const SKILLS_DIR = 'skills'
export const skillPath = (name: string) => `${SKILLS_DIR}/${name}/SKILL.md`

export async function listSkills(token: string, c: RepoConfig): Promise<SkillSummary[]> {
  const entries = await listDir(token, c, SKILLS_DIR)
  return entries
    .filter((e) => e.type === 'dir')
    .map((e) => ({ name: e.name, path: e.path }))
    .sort((a, b) => a.name.localeCompare(b.name))
}
