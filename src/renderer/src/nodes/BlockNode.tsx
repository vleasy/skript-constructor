import React, { memo } from 'react'
import { Handle, Position, type NodeProps } from '@xyflow/react'
import { getBlockById } from '../data'
import type { BlockCategory } from '../types'
import { Zap } from 'lucide-react'

const categoryAccent: Record<BlockCategory, string> = {
  trigger: '#F59E0B',
  action: '#06B6D4',
  condition: '#EF4444',
  variable: '#7C3AED',
  gui: '#F97316',
  command: '#22C55E'
}

function PropertyPreview({ defId, props }: { defId: string; props: Record<string, any> }) {
  const def = getBlockById(defId)
  if (!def) return null
  const displayField = def.fields.find(f => f.key !== 'delay' && f.key !== 'target')
  const val = displayField ? (props[displayField.key] ?? displayField.defaultValue) : null
  if (val === null || val === undefined || val === '') return null
  return (
    <div className="px-3 pb-2 pt-0">
      <div className="text-[10px] text-[#CBD5E1]/70 bg-[#1E293B]/50 rounded px-2 py-0.5 truncate font-mono">
        {String(val).length > 30 ? String(val).slice(0, 30) + '...' : String(val)}
      </div>
    </div>
  )
}

const BlockNode = memo(({ id, data, selected }: NodeProps) => {
  const def = getBlockById(data.definitionId)
  if (!def) {
    return <div className="rounded-lg border border-red-500/50 bg-red-500/10 px-3 py-2 text-xs text-red-400">Unknown: {data.definitionId}</div>
  }

  const accentColor = categoryAccent[def.type] || '#7C3AED'

  const circleBase = {
    width: 16,
    height: 16,
    background: accentColor,
    border: '3px solid rgba(255,255,255,0.9)',
    borderRadius: '50%',
    cursor: 'crosshair',
    zIndex: 10,
    boxShadow: '0 0 6px rgba(0,0,0,0.5), 0 0 0 2px rgba(255,255,255,0.15)'
  } as const

  return (
    <div className="group/block rounded-lg w-fit bg-[rgba(30,41,59,0.9)] backdrop-blur-sm border transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
      style={{
        borderColor: selected ? '#F59E0B' : 'rgba(255,255,255,0.08)',
        boxShadow: selected ? '0 0 0 3px rgba(245,158,11,0.3), 0 8px 32px rgba(0,0,0,0.3)' : '0 4px 16px rgba(0,0,0,0.2)',
        minWidth: 200
      }}
    >
      <Handle type="target" position={Position.Left} id="input"
        style={{ ...circleBase, left: -8, top: '50%' }}
        className="transition-all duration-200 hover:!w-[22px] hover:!h-[22px] hover:!shadow-[0_0_16px_rgba(255,255,255,0.6)]"
      />

      <div className="flex items-center gap-3 px-3 py-2.5 relative">
        <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg" style={{ backgroundColor: accentColor }} />
        <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${accentColor}20`, color: accentColor }}>
          <Zap className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-bold text-[#F1F5F9] truncate">{def.label}</div>
          <div className="text-[9px] text-[#64748B] capitalize">{def.type}</div>
        </div>
      </div>

      <PropertyPreview defId={def.id} props={data.properties || {}} />

      {def.branches ? (
        <div className="flex border-t border-white/5">
          <div className="flex-1 relative py-1 text-[9px] text-center text-green-400 bg-green-500/5">
            ✓ True
            <Handle type="source" position={Position.Right} id="branch-true"
              style={{ ...circleBase, background: '#22c55e', right: -8, top: '50%' }}
              className="transition-all duration-200 hover:!w-[22px] hover:!h-[22px] hover:!shadow-[0_0_16px_#22c55e]"
            />
          </div>
          <div className="w-px bg-white/5" />
          <div className="flex-1 relative py-1 text-[9px] text-center text-red-400 bg-red-500/5">
            ✗ False
            <Handle type="source" position={Position.Right} id="branch-false"
              style={{ ...circleBase, background: '#ef4444', right: -8, top: '50%' }}
              className="transition-all duration-200 hover:!w-[22px] hover:!h-[22px] hover:!shadow-[0_0_16px_#ef4444]"
            />
          </div>
        </div>
      ) : (
        <Handle type="source" position={Position.Right} id="output"
          style={{ ...circleBase, right: -8, top: '50%' }}
          className="transition-all duration-200 hover:!w-[22px] hover:!h-[22px] hover:!shadow-[0_0_16px_rgba(255,255,255,0.6)]"
        />
      )}
    </div>
  )
})

BlockNode.displayName = 'BlockNode'
export default BlockNode
