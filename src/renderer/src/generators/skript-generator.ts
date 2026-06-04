import type { Node, Edge } from '@xyflow/react'
import { getBlockById } from '../data'
import type { BlockDefinition } from '../types'

function buildGraph(nodes: Node[], edges: Edge[]) {
  const children = new Map<string, string[]>()
  const parentEdges = new Map<string, { source: string; handle: string | null | undefined }[]>()

  for (const edge of edges) {
    if (!children.has(edge.source)) children.set(edge.source, [])
    children.get(edge.source)!.push(edge.target)
    if (!parentEdges.has(edge.target)) parentEdges.set(edge.target, [])
    parentEdges.get(edge.target)!.push({ source: edge.source, handle: edge.sourceHandle })
  }

  return { children, parentEdges }
}

function findTriggerNodes(nodes: Node[]): Node[] {
  return nodes.filter((n) => {
    const def = getBlockById(n.data.definitionId)
    return def?.type === 'trigger'
  })
}

function indent(level: number): string {
  return '  '.repeat(level)
}

function generateConditionBlock(node: Node, def: BlockDefinition, props: Record<string, any>, children: Map<string, string[]>, nodesMap: Map<string, Node>, level: number): string {
  let condition = ''
  switch (def.id) {
    case 'has_permission':
      condition = `player has permission "${props.permission}"`
      break
    case 'has_item':
      condition = `player has ${props.amount} of ${props.material}`
      break
    case 'in_region':
      condition = `player is in region "${props.region}"`
      break
    case 'player_health':
      condition = `health of player ${props.operator} ${props.value}`
      break
    case 'gamemode_check':
      condition = `player's gamemode is ${props.gamemode}`
      break
    case 'is_online':
      condition = `"${props.player}" is online`
      break
    case 'random_chance':
      condition = `chance ${props.percent}%`
      break
    case 'is_time':
      condition = `time is ${props.time === 'day' ? 'day' : 'night'}`
      break
    case 'is_weather':
      condition = `weather is "${props.weather}"`
      break
    case 'entity_type_check':
      condition = `entity is ${props.entity_type}`
      break
    case 'variable_is_set':
      condition = `${props.variable} is set`
      break
    case 'compare_values':
      condition = `${props.a} ${props.operator} ${props.b}`
      break
    default:
      condition = `true`
  }

  let code = `${indent(level)}if ${condition}:\n`
  const childEdges = children.get(node.id) || []
  const trueChild = childEdges.length > 0 ? nodesMap.get(childEdges[0]) : null
  if (trueChild) {
    code += generateBlockCode(trueChild, children, nodesMap, level + 1)
  }

  const falseChild = childEdges.length > 1 ? nodesMap.get(childEdges[1]) : null
  if (falseChild) {
    code += `${indent(level)}else:\n`
    code += generateBlockCode(falseChild, children, nodesMap, level + 1)
  }

  return code
}

function generateActionBlock(node: Node, def: BlockDefinition, props: Record<string, any>, children: Map<string, Node[]>, level: number): string {
  let code = ''
  switch (def.id) {
    case 'give_item':
      code = `${indent(level)}give player ${props.amount} of ${props.material}\n`
      break
    case 'remove_item':
      code = `${indent(level)}remove ${props.amount} of ${props.material} from player\n`
      break
    case 'teleport':
      code = `${indent(level)}teleport player to ${props.target}\n`
      break
    case 'execute_command':
      if (props.executor === 'console') {
        code = `${indent(level)}console command "${props.command}"\n`
      } else {
        code = `${indent(level)}make player execute command "${props.command}"\n`
      }
      break
    case 'play_sound':
      code = `${indent(level)}play sound "${props.sound}" to player with volume ${props.volume}\n`
      break
    case 'spawn_entity':
      if (props.location) {
        code = `${indent(level)}spawn ${props.entity_type} at ${props.location}\n`
      } else {
        code = `${indent(level)}spawn ${props.entity_type} at location of player\n`
      }
      break
    case 'kill_entity':
      code = `${indent(level)}kill ${props.target}\n`
      break
    case 'heal_player':
      code = `${indent(level)}heal player by ${props.amount}\n`
      break
    case 'damage_player':
      code = `${indent(level)}damage player by ${props.amount}\n`
      break
    case 'set_gamemode':
      code = `${indent(level)}set player's gamemode to ${props.gamemode}\n`
      break
    case 'set_health':
      code = `${indent(level)}set health of player to ${props.amount}\n`
      break
    case 'set_food':
      code = `${indent(level)}set food level of player to ${props.level}\n`
      break
    case 'set_fly':
      code = `${indent(level)}set allow flight of player to ${props.state}\n`
      break
    case 'clear_inventory':
      code = `${indent(level)}clear player's inventory\n`
      break
    case 'clear_chat':
      code = `${indent(level)}clear chat of player\n`
      break
    case 'kick_player':
      code = `${indent(level)}kick player due to "${props.reason}"\n`
      break
    case 'ban_player':
      code = `${indent(level)}ban player due to "${props.reason}"\n`
      break
    case 'burn_player':
      code = `${indent(level)}set fire to player for ${props.seconds} seconds\n`
      break
    case 'strike_lightning':
      code = `${indent(level)}strike lightning at ${props.target}\n`
      break
    case 'set_block':
      code = `${indent(level)}set block at ${props.location} to ${props.material}\n`
      break
    case 'remove_block':
      code = `${indent(level)}remove block at ${props.location}\n`
      break
    case 'add_potion':
      code = `${indent(level)}apply ${props.effect} ${props.amplifier} to player for ${props.duration} seconds\n`
      break
    case 'remove_potion':
      code = `${indent(level)}remove ${props.effect} from player\n`
      break
    case 'open_gui':
      code = `${indent(level)}open virtual chest with size 3 named "${props.gui_name}" to player\n`
      break
    case 'wait':
      if (props.unit === 'ticks') {
        code = `${indent(level)}wait ${props.duration} ticks\n`
      } else {
        code = `${indent(level)}wait ${props.duration} seconds\n`
      }
      break
    case 'message_player':
      code = `${indent(level)}send "${props.text}" to player\n`
      break
    case 'broadcast_message':
      code = `${indent(level)}broadcast "${props.text}"\n`
      break
    case 'admin_command': {
      let cmd = ''
      switch (props.base_command) {
        case 'heal': cmd = `heal ${props.target_player}`; break
        case 'feed': cmd = `feed ${props.target_player}`; break
        case 'fly': cmd = `toggle fly of ${props.target_player}`; break
        case 'gamemode': cmd = `set gamemode of ${props.target_player} to ${props.gamemode_val}`; break
        case 'kill': cmd = `kill ${props.target_player}`; break
        case 'clear': cmd = `clear ${props.target_player}'s inventory`; break
        case 'kick': cmd = `kick ${props.target_player}`; break
        case 'ban': cmd = `ban ${props.target_player}`; break
        case 'teleport': cmd = `teleport ${props.target_player} to ${props.extra_arg || 'spawn'}`; break
        case 'give': cmd = `give ${props.extra_arg || 1} of ${props.target_player}`; break
        case 'custom': cmd = props.custom_cmd || 'say hello'; break
        default: cmd = `# Admin command: ${def.label}`
      }
      code = `${indent(level)}${cmd}\n`
      break
    }
    default:
      code = `${indent(level)}# Action: ${def.label}\n`
  }
  return code
}

function generateVariableBlock(node: Node, def: BlockDefinition, props: Record<string, any>, level: number): string {
  switch (def.id) {
    case 'set_variable': {
      const varName = props.scope === 'local' ? `{_${props.name}}` : `{${props.name}}`
      return `${indent(level)}set ${varName} to "${props.value}"\n`
    }
    case 'delete_variable':
      return `${indent(level)}delete ${props.name}\n`
    case 'add_to_variable':
      return `${indent(level)}add ${props.value} to ${props.name}\n`
    case 'remove_from_variable':
      return `${indent(level)}remove ${props.value} from ${props.name}\n`
    case 'list_add':
      return `${indent(level)}add "${props.value}" to ${props.list}\n`
    case 'list_remove':
      return `${indent(level)}remove "${props.value}" from ${props.list}\n`
    case 'loop_players':
      return `${indent(level)}loop all players:\n`
    case 'loop_entities':
      return `${indent(level)}loop all entities:\n`
    case 'loop_list':
      return `${indent(level)}loop ${props.list}:\n`
    default:
      return `${indent(level)}# Variable: ${def.label}\n`
  }
}

function generateCommandBlock(node: Node, def: BlockDefinition, props: Record<string, any>, level: number): string {
  switch (def.id) {
    case 'register_command':
      return `${indent(level)}# Command registration (add to command section):
${indent(level)}command /${props.name}:
${indent(level)}  aliases: ${props.aliases || 'none'}
${indent(level)}  permission: ${props.permission || 'none'}
${indent(level)}  description: ${props.description || ''}
${indent(level)}  trigger:
${indent(level)}    # Add logic here\n`
    case 'command_cooldown':
      return `${indent(level)}# Cooldown for ${props.command}: ${props.cooldown}s\n${indent(level)}cooldown has "${props.command}"\n${indent(level)}cooldown time is ${props.cooldown} seconds\n`
    case 'tab_completer':
      return `${indent(level)}# Tab complete for ${props.command}: ${props.args}\n`
    default:
      return `${indent(level)}# Command: ${def.label}\n`
  }
}

function generateBlockCode(node: Node, children: Map<string, string[]>, nodesMap: Map<string, Node>, level: number): string {
  const def = getBlockById(node.data.definitionId)
  if (!def) return ''
  const props = node.data.properties || {}

  if (def.type === 'condition') {
    return generateConditionBlock(node, def, props, children, nodesMap, level)
  }
  if (def.type === 'action') {
    let code = generateActionBlock(node, def, props, children, level)
    const childEdges = children.get(node.id) || []
    for (const childId of childEdges) {
      const child = nodesMap.get(childId)
      if (child) code += generateBlockCode(child, children, nodesMap, level)
    }
    return code
  }
  if (def.type === 'variable') {
    let code = generateVariableBlock(node, def, props, level)
    const childEdges = children.get(node.id) || []
    for (const childId of childEdges) {
      const child = nodesMap.get(childId)
      if (child) code += generateBlockCode(child, children, nodesMap, level)
    }
    return code
  }
  if (def.type === 'gui') {
    let code = generateGuiBlock(node, def, props, level)
    const childEdges = children.get(node.id) || []
    for (const childId of childEdges) {
      const child = nodesMap.get(childId)
      if (child) code += generateBlockCode(child, children, nodesMap, level)
    }
    return code
  }
  if (def.type === 'command') {
    let code = generateCommandBlock(node, def, props, level)
    const childEdges = children.get(node.id) || []
    for (const childId of childEdges) {
      const child = nodesMap.get(childId)
      if (child) code += generateBlockCode(child, children, nodesMap, level)
    }
    return code
  }

  return `${indent(level)}# ${def.label}\n`
}

function generateTriggerCode(node: Node, def: BlockDefinition, props: Record<string, any>, children: Map<string, string[]>, nodesMap: Map<string, Node>): string {
  let header = ''
  switch (def.id) {
    case 'on_join':
      header = 'on join:'
      break
    case 'on_quit':
      header = 'on quit:'
      break
    case 'on_death':
      header = 'on death:'
      break
    case 'on_break':
      if (props.material) header = `on break of ${props.material}:`
      else header = 'on break:'
      break
    case 'on_place':
      if (props.material) header = `on place of ${props.material}:`
      else header = 'on place:'
      break
    case 'on_right_click':
      if (props.on_item) header = `on right click on ${props.on_item}:`
      else header = 'on right click:'
      break
    case 'on_left_click':
      if (props.on_item) header = `on left click on ${props.on_item}:`
      else header = 'on left click:'
      break
    case 'on_kill':
      if (props.entity) header = `on kill of ${props.entity}:`
      else header = 'on kill:'
      break
    case 'on_chat':
      header = 'on chat:'
      break
    case 'on_damage':
      header = 'on damage:'
      break
    case 'on_heal':
      header = 'on heal:'
      break
    case 'on_respawn':
      header = 'on respawn:'
      break
    case 'on_pickup':
      if (props.item) header = `on pickup of ${props.item}:`
      else header = 'on pickup:'
      break
    case 'on_drop':
      header = 'on drop:'
      break
    case 'on_world_change':
      header = 'on world change:'
      break
    case 'on_region_enter':
      header = `on region enter "${props.region}":`
      break
    case 'on_region_leave':
      header = `on region leave "${props.region}":`
      break
    case 'on_command':
      header = `command /${props.command}:`
      break
    case 'every_timer':
      header = `every ${props.interval} ${props.unit}:`
      break
    default:
      header = `# Trigger: ${def.label}`
  }

  let code = `${header}\n`
  const childEdges = children.get(node.id) || []
  for (const childId of childEdges) {
    const child = nodesMap.get(childId)
    if (child) code += generateBlockCode(child, children, nodesMap, 1)
  }
  return code
}

function generateGuiBlock(node: Node, def: BlockDefinition, props: Record<string, any>, level: number): string {
  switch (def.id) {
    case 'create_gui':
      return `${indent(level)}# GUI: ${props.name} (ID: ${props.id || 'unnamed'}, rows: ${props.rows})\n`
    case 'add_slot':
      return `${indent(level)}# Slot ${props.slot}: ${props.material} -> ${props.gui_id}\n`
    case 'format_slot':
      return `${indent(level)}# Format slots [${props.slots}] with ${props.material} in ${props.gui_id}\n`
    case 'open_gui_to_player':
      return `${indent(level)}open virtual chest with size 3 named "${props.gui_id}" to player\n`
    case 'close_gui':
      return `${indent(level)}close player's inventory\n`
    default:
      return `${indent(level)}# GUI: ${def.label}\n`
  }
}

export function generateSkript(nodes: Node[], edges: Edge[]): string {
  const { children } = buildGraph(nodes, edges)
  const nodesMap = new Map<string, Node>()
  nodes.forEach((n) => nodesMap.set(n.id, n))

  const triggerNodes = findTriggerNodes(nodes)
  if (triggerNodes.length === 0) return '# No trigger blocks found. Add at least one trigger block.'

  let code = `# Generated by Skript Constructor\n# https://github.com/vleasy/skript-constructor\n\n`
  const visited = new Set<string>()

  for (const trigger of triggerNodes) {
    if (visited.has(trigger.id)) continue
    const def = getBlockById(trigger.data.definitionId)
    if (!def) continue
    code += generateTriggerCode(trigger, def, trigger.data.properties || {}, children, nodesMap)
    code += '\n'
    visited.add(trigger.id)
  }

  return code
}
