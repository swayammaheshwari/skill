import type { RepoConfig, SkillFile } from '../../types/skill'
import { getFile } from '../github/contents'
import { skillPath } from './listSkills'

export async function getSkill(token: string, c: RepoConfig, name: string): Promise<SkillFile> {
  const f = await getFile(token, c, skillPath(name))
  return { name, path: f.path, content: f.content, sha: f.sha }
}
