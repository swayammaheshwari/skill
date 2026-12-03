import { useCallback, useEffect, useState } from 'react'
import { useWorkspace } from '../context/workspace'
import { listSkills } from '../services/skills/listSkills'
import type { SkillSummary } from '../types/skill'

export function useSkills() {
  const { token, config, user } = useWorkspace()
  const [skills, setSkills] = useState<SkillSummary[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    if (!token || !user) return
    setLoading(true)
    setError(null)
    try {
      setSkills(await listSkills(token, config))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load skills.')
    } finally {
      setLoading(false)
    }
  }, [token, user, config])

  useEffect(() => {
    void refresh()
  }, [refresh])

  return { skills, loading, error, refresh }
}
