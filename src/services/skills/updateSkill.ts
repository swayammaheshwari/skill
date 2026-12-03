import type { RepoConfig } from '../../types/skill'
import { getFile, putFile } from '../github/contents'
import { skillPath } from './listSkills'
import { validateSkill } from './validateSkill'

/**
 * Commits new content. `baseSha` is the sha the user started editing from;
 * we re-fetch the latest sha right before committing and refuse if it moved.
 */
export async function updateSkill(
  token: string,
  c: RepoConfig,
  name: string,
  content: string,
  baseSha: string,
  message: string,
) {
  const v = validateSkill(content, name)
  if (!v.valid) throw new Error(v.errors.join(' '))
  const path = skillPath(name)
  const latest = await getFile(token, c, path)
  if (latest.sha !== baseSha) {
    throw new Error('The file changed remotely since you opened it. Reload before saving.')
  }
  return putFile(token, c, path, content, message || `Update skill: ${name}`, latest.sha)
}
