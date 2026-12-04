import { Link } from 'react-router-dom'
import { CopyButton } from '../components/CopyButton'
import { useWorkspace } from '../context/workspace'
import { getSkillText } from '../services/skills/getSkill'
import { rawSkillUrl } from '../services/skills/listSkills'
import type { SkillSummary } from '../types/skill'

interface Props {
  skills: SkillSummary[]
  loading: boolean
  error: string | null
}

/** Public landing page: every skill with copy buttons. No sign-in required. */
export function Dashboard({ skills, loading, error }: Props) {
  const { config, token, user } = useWorkspace()
  return (
    <div className="mx-auto max-w-4xl p-6 sm:p-8">
      <h1 className="text-2xl font-bold">Skill Library</h1>
      <p className="mt-1 text-sm text-slate-600">
        Copy a skill's <b>raw .md URL</b> and give it to any agent, or copy the markdown itself.
        {!user && ' Sign in (top right) with a GitHub token to create and edit skills.'}
      </p>
      {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {loading && <p className="mt-6 text-slate-500">Loading skills…</p>}
      {!loading && !error && skills.length === 0 && <p className="mt-6 text-slate-500">No skills yet.</p>}
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {skills.map((s) => {
          const url = rawSkillUrl(config, s.name)
          return (
            <li key={s.name} className="flex flex-col rounded-lg border border-slate-200 bg-white p-4">
              <Link to={`/skill/${s.name}`} className="font-medium hover:text-indigo-700">{s.name}</Link>
              <p className="mt-1 flex-1 text-sm text-slate-600">{s.description || 'No description.'}</p>
              <p className="mt-2 truncate font-mono text-[11px] text-slate-400" title={url}>{url}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <CopyButton primary label="Copy URL" text={url} />
                <CopyButton label="Copy markdown" text={() => getSkillText(user ? token : '', config, s.name)} />
                <Link to={`/skill/${s.name}`} className="rounded border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100">
                  {user ? 'Edit' : 'View'}
                </Link>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
