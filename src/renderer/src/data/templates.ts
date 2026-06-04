import type { Node, Edge } from '@xyflow/react'

export interface Template {
  id: string
  name: string
  description: string
  icon: string
  difficulty: 'easy' | 'medium' | 'hard'
  nodes: Node[]
  edges: Edge[]
}

export const templates: Template[] = [
  {
    id: 'welcome_join',
    name: 'Welcome Message',
    description: 'Приветствие игрока при входе на сервер',
    icon: 'log-in',
    difficulty: 'easy',
    nodes: [
      {
        id: 'n1', type: 'blockNode',
        position: { x: 50, y: 200 },
        data: { definitionId: 'on_join', properties: {} }
      },
      {
        id: 'n2', type: 'blockNode',
        position: { x: 350, y: 200 },
        data: { definitionId: 'send_message', properties: { target: 'player', text: '&aДобро пожаловать на сервер, %player%!' } }
      }
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2', sourceHandle: 'output', targetHandle: 'input', type: 'discordEdge' }
    ]
  },
  {
    id: 'give_item_on_join',
    name: 'Join Kit',
    description: 'Выдача стартового набора при входе',
    icon: 'gift',
    difficulty: 'easy',
    nodes: [
      {
        id: 'n1', type: 'blockNode',
        position: { x: 50, y: 200 },
        data: { definitionId: 'on_join', properties: {} }
      },
      {
        id: 'n2', type: 'blockNode',
        position: { x: 350, y: 200 },
        data: { definitionId: 'give_item', properties: { material: 'cooked_beef', amount: 16 } }
      },
      {
        id: 'n3', type: 'blockNode',
        position: { x: 350, y: 350 },
        data: { definitionId: 'send_message', properties: { target: 'player', text: '&aТы получил стартовый набор!' } }
      }
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2', sourceHandle: 'output', targetHandle: 'input', type: 'discordEdge' },
      { id: 'e2', source: 'n2', target: 'n3', sourceHandle: 'output', targetHandle: 'input', type: 'discordEdge' }
    ]
  },
  {
    id: 'vip_command',
    name: 'VIP Command',
    description: 'Команда /fly с проверкой прав',
    icon: 'shield-check',
    difficulty: 'medium',
    nodes: [
      {
        id: 'n1', type: 'blockNode',
        position: { x: 50, y: 150 },
        data: { definitionId: 'on_command', properties: { command: 'fly', aliases: '' } }
      },
      {
        id: 'n2', type: 'blockNode',
        position: { x: 350, y: 150 },
        data: { definitionId: 'has_permission', properties: { permission: 'vip.fly' } }
      },
      {
        id: 'n3', type: 'blockNode',
        position: { x: 650, y: 50 },
        data: { definitionId: 'set_fly', properties: { state: 'true' } }
      },
      {
        id: 'n4', type: 'blockNode',
        position: { x: 650, y: 200 },
        data: { definitionId: 'send_message', properties: { target: 'player', text: '&cУ тебя нет прав!' } }
      },
      {
        id: 'n5', type: 'blockNode',
        position: { x: 650, y: 350 },
        data: { definitionId: 'send_message', properties: { target: 'player', text: '&aПолет включён!' } }
      }
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2', sourceHandle: 'output', targetHandle: 'input', type: 'discordEdge' },
      { id: 'e2', source: 'n2', target: 'n3', sourceHandle: 'branch-true', targetHandle: 'input', type: 'discordEdge' },
      { id: 'e3', source: 'n3', target: 'n5', sourceHandle: 'output', targetHandle: 'input', type: 'discordEdge' },
      { id: 'e4', source: 'n2', target: 'n4', sourceHandle: 'branch-false', targetHandle: 'input', type: 'discordEdge' }
    ]
  }
]
