import { markdown } from '@codemirror/lang-markdown'
import CodeMirror from '@uiw/react-codemirror'

export function SkillEditor({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <CodeMirror
      value={value}
      height="100%"
      extensions={[markdown()]}
      onChange={onChange}
      basicSetup={{ lineNumbers: true, foldGutter: false }}
      className="h-full text-sm"
    />
  )
}
