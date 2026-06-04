import React from 'react'
import { BaseEdge, getBezierPath, type EdgeProps } from '@xyflow/react'

export default function DiscordEdge({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, selected }: EdgeProps) {
  const [edgePath] = getBezierPath({ sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition })

  return (
    <>
      <defs>
        <linearGradient id={`glow-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#22C55E" stopOpacity="1" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.9" />
        </linearGradient>
        <filter id={`shadow-${id}`}>
          <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#F59E0B" floodOpacity="0.3" />
        </filter>
      </defs>
      <BaseEdge
        id={id} path={edgePath}
        style={{
          stroke: `url(#glow-${id})`,
          strokeWidth: selected ? 3 : 2,
          filter: `url(#shadow-${id})`,
          transition: 'stroke-width 0.15s, filter 0.15s',
          cursor: 'pointer'
        }}
      />
    </>
  )
}
