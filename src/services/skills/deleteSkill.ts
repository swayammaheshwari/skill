import type { RepoConfig } from '../../types/skill'
import { deleteFile, getFile } from '../github/contents'
import { skillPath } from './listSkills'

export async function deleteSkill(token: string, c: RepoConfig, name: string) {
  const path = skillPath(name)
  const latest = await getFile(token, c, path)
  return deleteFile(token, c, path, `Delete skill: ${name}`, latest.sha)
}
