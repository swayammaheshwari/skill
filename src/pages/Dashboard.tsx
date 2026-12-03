import { Link } from 'react-router-dom'
import { useWorkspace } from '../context/workspace'
import type { SkillSummary } from '../types/skill'

export function Dashboard({ skills, error }: { skills: SkillSummary[]; error: string | null }) {
  const { user } = useWorkspace()
  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold">Skill Studio</h1>
      {!user ? (
        <p className="mt-3 text-slate-600">
          Not connected. Go to <Link className="text-indigo-600 underline" to="/settings">Settings</Link> and enter your token.
        </p>
      ) : (
        <>
          <p className="mt-1 text-sm text-slate-600">{skills.length} skill(s) in your library.</p>
          {error && <p className="mt-3 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {skills.map((s) => (
              <li key={s.name}>
                <Link to={`/skill/${s.name}`} className="block rounded-lg border border-slate-200 bg-white p-4 hover:border-indigo-400">
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-slate-500">{s.path}/SKILL.md</div>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
