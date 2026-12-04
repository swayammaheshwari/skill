import { Plus, Settings as SettingsIcon } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useWorkspace } from '../context/workspace'
import type { SkillSummary } from '../types/skill'

interface Props {
  skills: SkillSummary[]
  loading: boolean
  onCreate: () => void
}

/** Shown only to signed-in users: quick switcher plus create / settings. */
export function Sidebar({ skills, loading, onCreate }: Props) {
  const { config, confirmDiscard } = useWorkspace()
  const guard = (e: React.MouseEvent) => {
    if (!confirmDiscard()) e.preventDefault()
  }
  const link = ({ isActive }: { isActive: boolean }) =>
    `block truncate rounded px-3 py-1.5 text-sm ${isActive ? 'bg-indigo-100 font-medium text-indigo-800' : 'text-slate-700 hover:bg-slate-100'}`

  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="px-4 pt-3 text-xs text-slate-500">{config.owner}/{config.repo} · {config.branch}</div>
      <div className="flex items-center justify-between px-4 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Your skills
        <button onClick={onCreate} title="New skill" className="rounded p-1 hover:bg-slate-100">
          <Plus size={14} />
        </button>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2">
        {loading && <p className="px-3 py-1 text-sm text-slate-400">Loading…</p>}
        {!loading && skills.length === 0 && <p className="px-3 py-1 text-sm text-slate-400">No skills yet.</p>}
        {skills.map((s) => (
          <NavLink key={s.name} to={`/skill/${s.name}`} onClick={guard} className={link}>
            {s.name}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-slate-200 p-2">
        <NavLink to="/settings" onClick={guard} className={link}>
          <span className="flex items-center gap-2"><SettingsIcon size={14} /> Settings</span>
        </NavLink>
      </div>
    </aside>
  )
}
