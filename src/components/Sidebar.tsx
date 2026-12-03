import { BookOpen, LogOut, Plus, Settings as SettingsIcon } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/workspace'
import type { SkillSummary } from '../types/skill'

interface Props {
  skills: SkillSummary[]
  loading: boolean
  onCreate: () => void
}

export function Sidebar({ skills, loading, onCreate }: Props) {
  const { user, config, confirmDiscard, logout } = useWorkspace()
  const navigate = useNavigate()
  const guard = (e: React.MouseEvent) => {
    if (!confirmDiscard()) e.preventDefault()
  }
  const link = ({ isActive }: { isActive: boolean }) =>
    `block truncate rounded px-3 py-1.5 text-sm ${isActive ? 'bg-indigo-100 font-medium text-indigo-800' : 'text-slate-700 hover:bg-slate-100'}`

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <NavLink to="/" onClick={guard} className="flex items-center gap-2 border-b border-slate-200 px-4 py-3 font-semibold">
        <BookOpen size={18} /> Skill Studio
      </NavLink>
      <div className="px-4 py-2 text-xs text-slate-500">
        {user ? `@${user} · ${config.owner}/${config.repo}` : 'Not connected'}
      </div>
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
      <div className="space-y-0.5 border-t border-slate-200 p-2">
        <NavLink to="/settings" onClick={guard} className={link}>
          <span className="flex items-center gap-2"><SettingsIcon size={14} /> Settings</span>
        </NavLink>
        <button
          onClick={() => {
            if (confirmDiscard()) {
              logout()
              navigate('/settings')
            }
          }}
          className="flex w-full items-center gap-2 rounded px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
        >
          <LogOut size={14} /> Log out
        </button>
      </div>
    </aside>
  )
}
