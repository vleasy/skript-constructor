import type { BlockDefinition } from '../types'

export const commandBlocks: BlockDefinition[] = [
  {
    id: 'register_command',
    type: 'command',
    label: 'Register Command',
    icon: 'terminal-square',
    color: '#22C55E',
    description: 'Регистрирует кастомную команду',
    tags: ['command', 'команда', 'register'],
    fields: [
      { key: 'name', label: 'Название команды', type: 'string', placeholder: 'mycommand', defaultValue: '' },
      { key: 'aliases', label: 'Псевдонимы', type: 'string', placeholder: 'mc, mycmd', defaultValue: '' },
      { key: 'permission', label: 'Право (опционально)', type: 'string', placeholder: 'mycommand.use', defaultValue: '' },
      { key: 'description', label: 'Описание', type: 'string', placeholder: 'Моя команда', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'command_cooldown',
    type: 'command',
    label: 'Command Cooldown',
    icon: 'clock',
    color: '#22C55E',
    description: 'Добавляет кулдаун на команду',
    tags: ['command', 'cooldown', 'кулдаун'],
    fields: [
      { key: 'command', label: 'Команда', type: 'string', placeholder: '/mycommand', defaultValue: '' },
      { key: 'cooldown', label: 'Кулдаун (сек)', type: 'number', defaultValue: 5 },
      { key: 'message', label: 'Сообщение', type: 'string', placeholder: '&cПодождите!', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'tab_completer',
    type: 'command',
    label: 'Tab Completer',
    icon: 'list',
    color: '#22C55E',
    description: 'Добавляет автодополнение для команды',
    tags: ['command', 'tab', 'complete'],
    fields: [
      { key: 'command', label: 'Команда', type: 'string', placeholder: '/mycommand', defaultValue: '' },
      { key: 'args', label: 'Аргументы (через запятую)', type: 'string', placeholder: 'help, info, reload', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  }
]
