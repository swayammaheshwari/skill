import { Save, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CommitDialog } from '../components/CommitDialog'
import { CopyButton } from '../components/CopyButton'
import { MarkdownPreview } from '../components/MarkdownPreview'
import { SkillEditor } from '../components/SkillEditor'
import { useWorkspace } from '../context/workspace'
import { deleteSkill } from '../services/skills/deleteSkill'
import { getSkill } from '../services/skills/getSkill'
import { rawSkillUrl, skillPath } from '../services/skills/listSkills'
import { updateSkill } from '../services/skills/updateSkill'
import { validateSkill } from '../services/skills/validateSkill'
import type { SkillFile } from '../types/skill'

export function SkillDetails({ onChanged }: { onChanged: () => void }) {
  const { name = '' } = useParams()
  const { token, config, user, setDirty } = useWorkspace()
  const navigate = useNavigate()
  const [skill, setSkill] = useState<SkillFile | null>(null)
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [committing, setCommitting] = useState(false)
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    if (!token || !user) return
    setLoading(true)
    setError(null)
    try {
      const s = await getSkill(token, config, name)
      setSkill(s)
      setDraft(s.content)
      setDirty(false)
    } catch (e) {
      setSkill(null)
      setError(e instanceof Error ? e.message : 'Failed to load skill.')
    } finally {
      setLoading(false)
    }
  }, [token, user, config, name, setDirty])

  useEffect(() => {
    void load()
    return () => setDirty(false)
  }, [load, setDirty])

  const dirty = !!skill && draft !== skill.content
  useEffect(() => setDirty(dirty), [dirty, setDirty])

  const validation = validateSkill(draft, name)

  const commit = async (message: string) => {
    if (!skill) return
    setBusy(true)
    setError(null)
    try {
      await updateSkill(token, config, name, draft, skill.sha, message)
      setCommitting(false)
      await load()
      onChanged()
    } catch (e) {
      setCommitting(false)
      setError(e instanceof Error ? e.message : 'Commit failed.')
    } finally {
      setBusy(false)
    }
  }

  const remove = async () => {
    if (!window.confirm(`Delete skill "${name}"? This commits a deletion to ${config.branch}.`)) return
    setBusy(true)
    try {
      await deleteSkill(token, config, name)
      setDirty(false)
      onChanged()
      navigate('/')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Delete failed.')
    } finally {
      setBusy(false)
    }
  }

  if (!user) return <p className="p-8 text-slate-600">Connect in Settings first.</p>
  if (loading) return <p className="p-8 text-slate-500">Loading…</p>

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2">
        <div>
          <div className="font-semibold">{name}</div>
          <div className="text-xs text-slate-500">
            {config.branch} · {skillPath(name)} · {dirty ? 'Unsaved changes' : 'No unsaved changes'}
          </div>
        </div>
        <div className="flex gap-2">
          <CopyButton label="Copy URL" text={rawSkillUrl(config, name)} />
          <button onClick={remove} disabled={busy || !skill} className="flex items-center gap-1 rounded px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50">
            <Trash2 size={14} /> Delete
          </button>
          <button
            onClick={() => setCommitting(true)}
            disabled={!dirty || !validation.valid || busy}
            className="flex items-center gap-1 rounded bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <Save size={14} /> Commit changes
          </button>
        </div>
      </header>
      {error && (
        <p className="bg-red-50 px-4 py-2 text-sm text-red-700">
          {error} <button className="underline" onClick={() => void load()}>Reload</button>
        </p>
      )}
      {skill && !validation.valid && (
        <ul className="bg-amber-50 px-4 py-2 text-sm text-amber-800">
          {validation.errors.map((e) => <li key={e}>• {e}</li>)}
        </ul>
      )}
      {skill && (
        <div className="grid min-h-0 flex-1 grid-cols-2">
          <div className="min-h-0 overflow-auto border-r border-slate-200 bg-white"><SkillEditor value={draft} onChange={setDraft} /></div>
          <div className="min-h-0 overflow-auto bg-white p-4"><MarkdownPreview content={draft} /></div>
        </div>
      )}
      {committing && (
        <CommitDialog
          path={skillPath(name)}
          branch={config.branch}
          defaultMessage={`Update skill: ${name}`}
          busy={busy}
          onCommit={(m) => void commit(m)}
          onCancel={() => setCommitting(false)}
        />
      )}
    </div>
  )
}
