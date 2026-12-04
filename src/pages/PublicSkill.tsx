import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CopyButton } from '../components/CopyButton'
import { MarkdownPreview } from '../components/MarkdownPreview'
import { useWorkspace } from '../context/workspace'
import { getSkillText } from '../services/skills/getSkill'
import { rawSkillUrl } from '../services/skills/listSkills'

/** Read-only skill page for anonymous visitors. */
export function PublicSkill() {
  const { name = '' } = useParams()
  const { config } = useWorkspace()
  const [content, setContent] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const url = rawSkillUrl(config, name)

  useEffect(() => {
    let cancelled = false
    getSkillText('', config, name)
      .then((t) => !cancelled && (setContent(t), setError(null)))
      .catch((e) => !cancelled && setError(e instanceof Error ? e.message : 'Failed to load skill.'))
    return () => {
      cancelled = true
    }
  }, [config, name])

  return (
    <div className="mx-auto max-w-3xl p-6 sm:p-8">
      <Link to="/" className="text-sm text-indigo-600 hover:underline">← All skills</Link>
      <h1 className="mt-2 text-2xl font-bold">{name}</h1>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <CopyButton primary label="Copy URL" text={url} />
        <CopyButton label="Copy markdown" text={() => getSkillText('', config, name)} />
      </div>
      <p className="mt-2 break-all rounded bg-slate-100 px-3 py-2 font-mono text-xs text-slate-600">{url}</p>
      {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {content === null && !error && <p className="mt-6 text-slate-500">Loading…</p>}
      {content !== null && (
        <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5">
          <MarkdownPreview content={content} />
        </div>
      )}
    </div>
  )
}
