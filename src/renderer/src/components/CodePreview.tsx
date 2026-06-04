import React from 'react'
import { useEditorStore } from '../store/editorStore'
import { useProjectStore } from '../store/projectStore'
import { generateSkript } from '../generators/skript-generator'
import { X } from 'lucide-react'

export function CodePreview() {
  const { showCodePreview, toggleCodePreview } = useProjectStore()
  const { nodes, edges } = useEditorStore()

  if (!showCodePreview) return null

  let code = ''
  try { code = generateSkript(nodes, edges) }
  catch (e) { code = '# Error generating code:\n# ' + (e instanceof Error ? e.message : String(e)) }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(10,15,30,0.8)] backdrop-blur-sm animate-glass-in">
      <div className="w-[800px] max-h-[80vh] glass rounded-2xl overflow-hidden shadow-2xl animate-scale-in">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
          <span className="text-sm font-semibold text-[#F1F5F9]">Generated Skript Code</span>
          <button onClick={toggleCodePreview} className="text-[#64748B] hover:text-[#F1F5F9] transition-colors"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-4 overflow-y-auto max-h-[calc(80vh-50px)]">
          <pre className="text-xs text-[#94A3B8] font-mono leading-relaxed whitespace-pre-wrap">{code}</pre>
        </div>
      </div>
    </div>
  )
}
