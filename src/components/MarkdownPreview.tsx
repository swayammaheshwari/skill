import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { parseFrontmatter } from '../services/skills/validateSkill'

// react-markdown does not render raw HTML by default, so this is XSS-safe.
export function MarkdownPreview({ content }: { content: string }) {
  const fm = parseFrontmatter(content)
  const body = fm ? fm.body : content
  return (
    <div className="md-preview">
      {fm && (
        <div className="mb-3 rounded border border-slate-200 bg-slate-50 p-3 text-sm">
          <div><span className="font-semibold">name:</span> {String(fm.data.name ?? '')}</div>
          <div><span className="font-semibold">description:</span> {String(fm.data.description ?? '')}</div>
        </div>
      )}
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
    </div>
  )
}
