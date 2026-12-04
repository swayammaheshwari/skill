import { useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { useWorkspace } from './context/workspace'
import { useSkills } from './hooks/useSkills'
import { Dashboard } from './pages/Dashboard'
import { PublicSkill } from './pages/PublicSkill'
import { Settings } from './pages/Settings'
import { SkillDetails } from './pages/SkillDetails'
import { createSkill } from './services/skills/createSkill'

export default function App() {
  const { token, config, user, confirmDiscard } = useWorkspace()
  const { skills, loading, error, refresh } = useSkills()
  const navigate = useNavigate()
  const [createError, setCreateError] = useState<string | null>(null)

  const onCreate = async () => {
    if (!confirmDiscard()) return
    const name = window.prompt('New skill name (kebab-case, e.g. my-skill):')?.trim()
    if (!name) return
    setCreateError(null)
    try {
      await createSkill(token, config, name)
      await refresh()
      navigate(`/skill/${name}`)
    } catch (e) {
      setCreateError(e instanceof Error ? e.message : 'Could not create skill.')
      navigate('/')
    }
  }

  return (
    <div className="flex h-full flex-col">
      <TopBar />
      <div className="flex min-h-0 flex-1">
        {user && <Sidebar skills={skills} loading={loading} onCreate={() => void onCreate()} />}
        <main className="min-w-0 flex-1 overflow-auto">
          {createError && <p className="bg-red-50 px-4 py-2 text-sm text-red-700">{createError}</p>}
          <Routes>
            <Route path="/" element={<Dashboard skills={skills} loading={loading} error={error} />} />
            <Route
              path="/skill/:name"
              element={user ? <SkillDetails onChanged={() => void refresh()} /> : <PublicSkill />}
            />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
