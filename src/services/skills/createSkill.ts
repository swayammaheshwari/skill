import type { RepoConfig } from '../../types/skill'
import { putFile } from '../github/contents'
import { skillPath } from './listSkills'
import { NAME_RE, skillTemplate, validateSkill } from './validateSkill'

export async function createSkill(
  token: string,
  c: RepoConfig,
  name: string,
  content = skillTemplate(name),
) {
  if (!NAME_RE.test(name)) throw new Error('Skill name must be kebab-case (a-z, 0-9, hyphens).')
  const v = validateSkill(content, name)
  if (!v.valid) throw new Error(v.errors.join(' '))
  // No sha => GitHub returns 422 if the file already exists, so we never overwrite.
  return putFile(token, c, skillPath(name), content, `Add skill: ${name}`)
}
