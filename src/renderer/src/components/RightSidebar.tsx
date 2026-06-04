import React from 'react'
import { useEditorStore } from '../store/editorStore'
import { getBlockById } from '../data'
import { Input, Select, Toggle } from './ui/Input'
import { X, Settings, Trash2, Info } from 'lucide-react'
import { Button } from './ui/Button'
import type { FieldDef } from '../types'

function FieldRenderer({ field, value, onChange }: { field: FieldDef; value: any; onChange: (key: string, val: any) => void }) {
  switch (field.type) {
    case 'string':
      return <Input label={field.label} placeholder={field.placeholder} value={value ?? field.defaultValue ?? ''} onChange={(e) => onChange(field.key, e.target.value)} />
    case 'number':
      return <Input label={field.label} type="number" placeholder={field.placeholder} value={value ?? field.defaultValue ?? 0} onChange={(e) => onChange(field.key, Number(e.target.value))} />
    case 'boolean':
      return <Toggle label={field.label} checked={value ?? field.defaultValue ?? false} onChange={(checked) => onChange(field.key, checked)} />
    case 'select':
      return <Select label={field.label} options={field.options || []} value={value ?? field.defaultValue ?? ''} onChange={(val) => onChange(field.key, val)} />
    case 'multiline':
      return <Input label={field.label} type="textarea" placeholder={field.placeholder} value={value ?? field.defaultValue ?? ''} onChange={(e) => onChange(field.key, e.target.value)} />
    default:
      return <Input label={field.label} placeholder={field.placeholder} value={String(value ?? field.defaultValue ?? '')} onChange={(e) => onChange(field.key, e.target.value)} />
  }
}

export function RightSidebar() {
  const { selectedNodeId, nodes, updateNodeData, removeSelected, selectNode } = useEditorStore()
  const selectedNode = nodes.find(n => n.id === selectedNodeId)
  const def = selectedNode ? getBlockById(selectedNode.data.definitionId) : null

  if (!selectedNode || !def) {
    return (
      <aside className="w-[320px] bg-[#0A0F1E]/80 backdrop-blur-xl border-l border-white/5 flex flex-col shrink-0">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Settings className="w-10 h-10 mx-auto mb-3 text-[#475569]" />
            <p className="text-sm text-[#475569] font-medium">Select a block to edit</p>
          </div>
        </div>
      </aside>
    )
  }

  const props = selectedNode.data.properties || {}

  return (
    <aside className="w-[320px] bg-[#0A0F1E]/80 backdrop-blur-xl border-l border-white/5 flex flex-col shrink-0 animate-slide-right">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: def.color }} />
          <span className="text-sm font-semibold text-[#F1F5F9]">{def.label}</span>
        </div>
        <button onClick={() => selectNode(null)} className="text-[#64748B] hover:text-[#F1F5F9] transition-colors"><X className="w-3.5 h-3.5" /></button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {def.fields.length === 0 ? (
          <div className="flex items-start gap-2 text-xs text-[#64748B] p-2 glass-light rounded-lg">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" /><p>No configurable properties.</p>
          </div>
        ) : (
          def.fields.map((field) => <FieldRenderer key={field.key} field={field} value={props[field.key]} onChange={(k, v) => updateNodeData(selectedNode.id, { [k]: v })} />)
        )}
        <div className="pt-2 border-t border-white/5">
          <div className="text-[10px] text-[#64748B] font-medium uppercase tracking-wider mb-2">Block Info</div>
          <div className="space-y-1 text-xs text-[#94A3B8]">
            <div className="flex justify-between"><span>Type</span><span className="capitalize text-[#F1F5F9]">{def.type}</span></div>
            <div className="flex justify-between"><span>ID</span><span className="text-[#64748B]">{def.id}</span></div>
          </div>
        </div>
      </div>
      <div className="p-3 border-t border-white/5">
        <Button variant="danger" size="sm" icon={<Trash2 className="w-3.5 h-3.5" />} onClick={removeSelected} className="w-full">Delete Block</Button>
      </div>
    </aside>
  )
}
