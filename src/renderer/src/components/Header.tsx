import React, { useState } from 'react'
import { useEditorStore } from '../store/editorStore'
import { useProjectStore } from '../store/projectStore'
import { generateSkript } from '../generators/skript-generator'
import { Button } from './ui/Button'
import { Undo2, Redo2, Save, Code2, Play, Pencil, Github } from 'lucide-react'

export function Header() {
  const { projectName, setProjectName, undo, redo, nodes, edges, clearProject, setWelcomeScreen } = useEditorStore()
  const { saveProject, toggleCodePreview } = useProjectStore()
  const [editingName, setEditingName] = useState(false)
  const [nameInput, setNameInput] = useState(projectName)

  const handleSave = async () => { await saveProject(nodes, edges) }

  const handleExport = () => {
    try {
      const code = generateSkript(nodes, edges)
      const blob = new Blob([code], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url; a.download = 'script.sk'; a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      alert('Export failed: ' + (e instanceof Error ? e.message : String(e)))
    }
  }

  const handleCopy = () => {
    try {
      const code = generateSkript(nodes, edges)
      navigator.clipboard.writeText(code).then(() => alert('Code copied to clipboard!'))
    } catch (e) {
      alert('Copy failed: ' + (e instanceof Error ? e.message : String(e)))
    }
  }

  const handleNew = () => { clearProject(); setWelcomeScreen(true) }

  return (
    <header className="h-12 bg-[#0A0F1E]/85 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-3 shrink-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#F59E0B] to-[#22C55E] flex items-center justify-center shadow-lg shadow-amber-500/20">
          <span className="text-white text-xs font-bold">SC</span>
        </div>
        {editingName ? (
          <input autoFocus className="bg-[#1E293B] text-sm text-[#F1F5F9] px-2 py-0.5 rounded border border-white/20 outline-none w-40"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            onBlur={() => { setProjectName(nameInput); setEditingName(false) }}
            onKeyDown={(e) => { if (e.key === 'Enter') { setProjectName(nameInput); setEditingName(false) } }}
          />
        ) : (
          <button onClick={() => setEditingName(true)} className="flex items-center gap-1 text-sm text-[#F1F5F9] hover:text-[#F59E0B] transition-colors group">
            <span>{projectName}</span>
            <Pencil className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#64748B]" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-1">
        <div className="w-px h-5 bg-white/10 mx-1" />
        <Button variant="ghost" size="sm" icon={<Undo2 className="w-3.5 h-3.5" />} onClick={undo} title="Undo" />
        <Button variant="ghost" size="sm" icon={<Redo2 className="w-3.5 h-3.5" />} onClick={redo} title="Redo" />
        <div className="w-px h-5 bg-white/10 mx-1" />
        <Button variant="ghost" size="sm" icon={<Save className="w-3.5 h-3.5" />} onClick={handleSave} title="Save project" />
        <Button variant="ghost" size="sm" icon={<Code2 className="w-3.5 h-3.5" />} onClick={toggleCodePreview} title="Preview code" />
        <div className="w-px h-5 bg-white/10 mx-1" />
        <Button variant="glass" size="sm" onClick={handleCopy} title="Copy code to clipboard">Copy</Button>
        <Button variant="primary" size="sm" icon={<Play className="w-3.5 h-3.5" />} onClick={handleExport} title="Export .sk file">Export</Button>
        <Button variant="ghost" size="sm" onClick={handleNew} title="New project" className="ml-1 text-[#94A3B8] hover:text-[#F1F5F9]">New</Button>
      </div>
    </header>
  )
}
