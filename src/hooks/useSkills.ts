import { useCallback, useEffect, useState } from 'react'
import { useWorkspace } from '../context/workspace'
import { listSkills } from '../services/skills/listSkills'
import type { SkillSummary } from '../types/skill'

/** Loads the library. Anonymous visitors read the public repo; signed-in users use their token. */
export function useSkills() {
  const { token, config, user } = useWorkspace()
  const [skills, setSkills] = useState<SkillSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setSkills(await listSkills(user ? token : '', config))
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
