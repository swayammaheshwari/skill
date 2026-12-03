import { useState } from 'react'

interface Props {
  path: string
  branch: string
  defaultMessage: string
  busy: boolean
  onCommit: (message: string) => void
  onCancel: () => void
}

export function CommitDialog({ path, branch, defaultMessage, busy, onCommit, onCancel }: Props) {
  const [message, setMessage] = useState(defaultMessage)
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
        className="w-full max-w-md rounded-lg bg-white p-5 shadow-xl"
        onSubmit={(e) => {
          e.preventDefault()
          if (message.trim()) onCommit(message.trim())
        }}
      >
        <h2 className="text-lg font-semibold">Commit changes</h2>
        <p className="mt-1 text-xs text-slate-500">{branch} · {path}</p>
        <input
          autoFocus
          className="mt-4 w-full rounded border border-slate-300 px-3 py-2 text-sm"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Commit message"
        />
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" onClick={onCancel} disabled={busy} className="rounded px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100">
            Cancel
          </button>
          <button type="submit" disabled={busy || !message.trim()} className="rounded bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50">
            {busy ? 'Committing…' : 'Commit'}
          </button>
        </div>
      </form>
    </div>
  )
}
