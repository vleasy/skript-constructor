import React, { memo } from 'react'
import { Handle, Position, type NodeProps } from '@xyflow/react'

const GroupNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={`min-w-[250px] min-h-[100px] rounded-xl border-2 border-dashed transition-all duration-200 ${
      selected ? 'border-[#F59E0B]/50 bg-[#F59E0B]/5' : 'border-white/10 bg-white/[0.02]'
    }`}>
      <Handle type="target" position={Position.Left} id="input"
        style={{ width: 10, height: 10, background: '#64748B', border: '2px solid #fff', borderRadius: '50%', left: -5, top: '50%', cursor: 'crosshair' }}
      />
      <Handle type="source" position={Position.Right} id="output"
        style={{ width: 10, height: 10, background: '#64748B', border: '2px solid #fff', borderRadius: '50%', right: -5, top: '50%', cursor: 'crosshair' }}
      />
      <div className="px-3 py-2 text-[10px] text-[#64748B] font-medium uppercase tracking-wider">
        {data.label || 'Group'}
      </div>
    </div>
  )
})

GroupNode.displayName = 'GroupNode'
export default GroupNode
