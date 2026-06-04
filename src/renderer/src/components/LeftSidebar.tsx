import React, { useState, useMemo } from 'react'
import { allBlocks } from '../data'
import type { BlockDefinition, BlockCategory } from '../types'
import { Search, Zap, Play, GitBranch, Variable, ChevronDown, ChevronRight, GripVertical, LayoutGrid, TerminalSquare } from 'lucide-react'

const categoryMeta: Record<BlockCategory, { icon: React.ReactNode; label: string; color: string }> = {
  trigger: { icon: <Zap className="w-3.5 h-3.5" />, label: 'Triggers', color: '#F59E0B' },
  action: { icon: <Play className="w-3.5 h-3.5" />, label: 'Actions', color: '#06B6D4' },
  condition: { icon: <GitBranch className="w-3.5 h-3.5" />, label: 'Conditions', color: '#EF4444' },
  variable: { icon: <Variable className="w-3.5 h-3.5" />, label: 'Variables', color: '#7C3AED' },
  gui: { icon: <LayoutGrid className="w-3.5 h-3.5" />, label: 'GUI & Menus', color: '#F97316' },
  command: { icon: <TerminalSquare className="w-3.5 h-3.5" />, label: 'Commands', color: '#22C55E' }
}

const categoryOrder: BlockCategory[] = ['trigger', 'condition', 'action', 'variable', 'gui', 'command']

export function LeftSidebar() {
  const [search, setSearch] = useState('')
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})

  const filtered = useMemo(() => {
    if (!search.trim()) return allBlocks
    const q = search.toLowerCase()
    return allBlocks.filter(b => b.label.toLowerCase().includes(q) || b.tags.some(t => t.includes(q)) || b.description.toLowerCase().includes(q))
  }, [search])

  const grouped = useMemo(() => {
    const map = new Map<BlockCategory, BlockDefinition[]>()
    for (const cat of categoryOrder) map.set(cat, [])
    for (const block of filtered) { const arr = map.get(block.type); if (arr) arr.push(block) }
    return map
  }, [filtered])

  const onDragStart = (event: React.DragEvent, definitionId: string) => {
    event.dataTransfer.setData('application/reactflow', definitionId); event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <aside className="w-[280px] bg-[#0A0F1E]/80 backdrop-blur-xl border-r border-white/5 flex flex-col shrink-0 overflow-hidden">
      <div className="p-3 border-b border-white/5">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#64748B]" />
          <input className="w-full bg-[#1E293B]/60 backdrop-blur-sm border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#F1F5F9] placeholder-[#64748B] outline-none focus:border-[#F59E0B]/40 transition-all"
            placeholder="Search blocks..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto py-1 space-y-0.5">
        {categoryOrder.map((cat) => {
          const blocks = grouped.get(cat) || []
          const meta = categoryMeta[cat]
          const isCollapsed = collapsed[cat]
          if (blocks.length === 0 && !search) return null
          return (
            <div key={cat}>
              <button className="w-full flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-white/5 transition-all"
                onClick={() => setCollapsed(prev => ({ ...prev, [cat]: !prev[cat] }))}>
                {isCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                {meta.icon}<span>{meta.label}</span>
                {!search && <span className="ml-auto text-[10px] text-[#64748B]">{blocks.length}</span>}
              </button>
              {!isCollapsed && blocks.map((block) => (
                <div key={block.id} draggable onDragStart={(e) => onDragStart(e, block.id)}
                  className="flex items-center gap-2 px-3 py-2 mx-2 rounded-lg cursor-grab active:cursor-grabbing hover:bg-[#F59E0B]/10 transition-all duration-200 hover:scale-[1.02] group/item relative">
                  <div className="w-5 h-5 rounded flex items-center justify-center shrink-0" style={{ backgroundColor: `${block.color}20`, color: block.color }}>
                    <Zap className="w-3 h-3" />
                  </div>
                  <span className="text-xs text-[#F1F5F9] truncate flex-1 min-w-0 font-medium">{block.label}</span>
                  <GripVertical className="w-3 h-3 text-[#64748B] opacity-0 group-hover/item:opacity-100 transition-opacity shrink-0" />
                  <div className="absolute left-0 right-0 top-full mt-0.5 mx-1 p-2 rounded-lg glass shadow-xl opacity-0 pointer-events-none group-hover/item:opacity-100 transition-opacity z-50">
                    <div className="text-[10px] font-semibold text-[#F1F5F9] mb-0.5">{block.label}</div>
                    <div className="text-[9px] text-[#94A3B8] leading-relaxed">{block.description}</div>
                  </div>
                </div>
              ))}
            </div>
          )
        })}
      </div>
    </aside>
  )
}
