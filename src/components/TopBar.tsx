import { BookOpen, LogIn, LogOut } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/workspace'

export function TopBar() {
  const { user, confirmDiscard, logout } = useWorkspace()
  const navigate = useNavigate()
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
      <Link
        to="/"
        onClick={(e) => {
          if (!confirmDiscard()) e.preventDefault()
        }}
        className="flex items-center gap-2 font-semibold"
      >
        <BookOpen size={18} /> Skill Library
      </Link>
      {user ? (
        <div className="flex items-center gap-3 text-sm">
          <span className="text-slate-600">@{user}</span>
          <button
            onClick={() => {
              if (confirmDiscard()) {
                logout()
                navigate('/')
              }
            }}
            className="inline-flex items-center gap-1 rounded px-2.5 py-1 text-slate-700 hover:bg-slate-100"
          >
            <LogOut size={14} /> Log out
          </button>
        </div>
      ) : (
        <Link to="/settings" className="inline-flex items-center gap-1 rounded bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700">
          <LogIn size={14} /> Sign in
        </Link>
      )}
    </header>
  )
}
