import { parse } from 'yaml'
import type { ValidationResult } from '../../types/skill'

export const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/

export function parseFrontmatter(content: string): { data: Record<string, unknown>; body: string } | null {
  const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!m) return null
  try {
    const data = parse(m[1])
    if (data === null || typeof data !== 'object' || Array.isArray(data)) return null
    return { data: data as Record<string, unknown>, body: m[2] }
  } catch {
    return null
  }
}

export function validateSkill(content: string, folderName?: string): ValidationResult {
  const errors: string[] = []
  const fm = parseFrontmatter(content)
  if (!fm) {
    return { valid: false, errors: ['Missing or invalid YAML frontmatter (--- ... ---).'] }
  }
  const { name, description } = fm.data
  if (typeof name !== 'string' || !name) errors.push('Frontmatter "name" is required.')
  else {
    if (!NAME_RE.test(name)) errors.push('"name" must be kebab-case (a-z, 0-9, hyphens).')
    if (folderName && name !== folderName) errors.push(`"name" must match the folder "${folderName}".`)
  }
  if (typeof description !== 'string' || !description.trim()) errors.push('Frontmatter "description" is required.')
  return { valid: errors.length === 0, errors }
}

export const skillTemplate = (name: string) =>
  `---\nname: ${name}\ndescription: Describe what this skill does and when to use it.\n---\n\n# ${name}\n\n## Instructions\n\n- \n`
