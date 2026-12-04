export interface RepoConfig {
  owner: string
  repo: string
  branch: string
}

export interface SkillSummary {
  name: string
  path: string // skills/<name>
  description: string
}

export interface SkillFile {
  name: string
  path: string // skills/<name>/SKILL.md
  content: string
  sha: string
}

export interface ValidationResult {
  valid: boolean
  errors: string[]
}
