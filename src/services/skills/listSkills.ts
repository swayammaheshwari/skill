import type { RepoConfig, SkillSummary } from '../../types/skill'
import { listDir } from '../github/contents'
import { getSkillText } from './getSkill'
import { parseFrontmatter } from './validateSkill'

export const SKILLS_DIR = 'skills'
export const skillPath = (name: string) => `${SKILLS_DIR}/${name}/SKILL.md`

/** Public, shareable URL of the raw SKILL.md. Works for any agent (public repos only). */
export const rawSkillUrl = (c: RepoConfig, name: string) =>
  `https://raw.githubusercontent.com/${c.owner}/${c.repo}/${c.branch}/${skillPath(name)}`

/** Works without a token for public repos (token '' = anonymous). */
export async function listSkills(token: string, c: RepoConfig): Promise<SkillSummary[]> {
  const entries = await listDir(token, c, SKILLS_DIR)
  const dirs = entries.filter((e) => e.type === 'dir')
  const skills = await Promise.all(
    dirs.map(async (e): Promise<SkillSummary> => {
      let description = ''
      try {
        const fm = parseFrontmatter(await getSkillText(token, c, e.name))
        description = typeof fm?.data.description === 'string' ? fm.data.description : ''
      } catch {
        /* leave description empty */
      }
      return { name: e.name, path: e.path, description }
    }),
  )
  return skills.sort((a, b) => a.name.localeCompare(b.name))
}
