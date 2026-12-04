import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/workspace'

export function Settings() {
  const { config, token, user, connecting, error, connect } = useWorkspace()
  const navigate = useNavigate()
  const [owner, setOwner] = useState(config.owner)
  const [repo, setRepo] = useState(config.repo)
  const [branch, setBranch] = useState(config.branch)
  const [pat, setPat] = useState('')

  const field = 'mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm'

  return (
    <div className="mx-auto max-w-lg p-8">
      <h1 className="text-2xl font-bold">{user ? 'Settings' : 'Sign in'}</h1>
      <p className="mt-1 text-sm text-slate-600">
        Browsing and copying skills needs no sign-in. To create, edit and delete skills, sign in with a fine-grained
        GitHub token scoped to the skills repo with <b>Contents: Read and write</b> and <b>Metadata: Read-only</b>.
      </p>
      <form
        className="mt-6 space-y-4"
        onSubmit={async (e) => {
          e.preventDefault()
          const ok = await connect(pat || token, { owner: owner.trim(), repo: repo.trim(), branch: branch.trim() || 'main' })
          if (ok) {
            setPat('')
            navigate('/')
          }
        }}
      >
        <label className="block text-sm font-medium">Owner
          <input className={field} value={owner} onChange={(e) => setOwner(e.target.value)} required />
        </label>
        <label className="block text-sm font-medium">Repository
          <input className={field} value={repo} onChange={(e) => setRepo(e.target.value)} required />
        </label>
        <label className="block text-sm font-medium">Branch
          <input className={field} value={branch} onChange={(e) => setBranch(e.target.value)} />
        </label>
        <label className="block text-sm font-medium">Personal access token
          <input
            className={field}
            type="password"
            autoComplete="off"
            value={pat}
            onChange={(e) => setPat(e.target.value)}
            placeholder={token ? '•••••••• (kept for this session)' : 'github_pat_…'}
            required={!token}
          />
        </label>
        <p className="text-xs text-slate-500">
          Stored in sessionStorage only and cleared when you log out or close the tab.
        </p>
        {error && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {user && !error && <p className="rounded bg-green-50 p-3 text-sm text-green-700">Connected as @{user}.</p>}
        <button disabled={connecting} className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50">
          {connecting ? 'Signing in…' : user ? 'Reconnect' : 'Sign in'}
        </button>
      </form>
    </div>
  )
}
