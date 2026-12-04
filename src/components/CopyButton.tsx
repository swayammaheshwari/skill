import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // Fallback for non-secure contexts / blocked clipboard API.
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
}

interface Props {
  /** Text to copy, or an async producer (e.g. fetch the markdown). */
  text: string | (() => Promise<string>)
  label: string
  primary?: boolean
}

export function CopyButton({ text, label, primary = false }: Props) {
  const [state, setState] = useState<'idle' | 'copied' | 'error'>('idle')
  const onClick = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await copyText(typeof text === 'string' ? text : await text())
      setState('copied')
    } catch {
      setState('error')
    }
    setTimeout(() => setState('idle'), 1500)
  }
  const style = primary
    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
    : 'border border-slate-300 text-slate-700 hover:bg-slate-100'
  return (
    <button onClick={onClick} className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium ${style}`}>
      {state === 'copied' ? <Check size={12} /> : <Copy size={12} />}
      {state === 'copied' ? 'Copied!' : state === 'error' ? 'Failed' : label}
    </button>
  )
}
