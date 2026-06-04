import type { BlockDefinition } from '../types'

export const triggers: BlockDefinition[] = [
  {
    id: 'on_join',
    type: 'trigger',
    label: 'On Join',
    icon: 'log-in',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок заходит на сервер',
    tags: ['join', 'вход', 'игрок'],
    fields: [],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_quit',
    type: 'trigger',
    label: 'On Quit',
    icon: 'log-out',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок выходит с сервера',
    tags: ['quit', 'выход', 'игрок'],
    fields: [],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_death',
    type: 'trigger',
    label: 'On Death',
    icon: 'skull',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок умирает',
    tags: ['death', 'смерть'],
    fields: [],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_break',
    type: 'trigger',
    label: 'On Break',
    icon: 'pickaxe',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок ломает блок',
    tags: ['break', 'ломка', 'блок'],
    fields: [
      { key: 'material', label: 'Материал (опционально)', type: 'string', placeholder: 'diamond_ore', defaultValue: '' }
    ],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_place',
    type: 'trigger',
    label: 'On Place',
    icon: 'square',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок ставит блок',
    tags: ['place', 'установка', 'блок'],
    fields: [
      { key: 'material', label: 'Материал (опционально)', type: 'string', placeholder: 'stone', defaultValue: '' }
    ],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_right_click',
    type: 'trigger',
    label: 'On Right Click',
    icon: 'mouse-pointer-2',
    color: '#F59E0B',
    description: 'Срабатывает при правом клике',
    tags: ['click', 'клик', 'правый'],
    fields: [
      { key: 'on_item', label: 'Предмет (опционально)', type: 'string', placeholder: 'stick', defaultValue: '' }
    ],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_left_click',
    type: 'trigger',
    label: 'On Left Click',
    icon: 'mouse-pointer',
    color: '#F59E0B',
    description: 'Срабатывает при левом клике',
    tags: ['click', 'клик', 'левый'],
    fields: [
      { key: 'on_item', label: 'Предмет (опционально)', type: 'string', placeholder: 'sword', defaultValue: '' }
    ],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_kill',
    type: 'trigger',
    label: 'On Kill',
    icon: 'sword',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок убивает моба или игрока',
    tags: ['kill', 'убийство'],
    fields: [
      { key: 'entity', label: 'Тип сущности (опционально)', type: 'string', placeholder: 'zombie', defaultValue: '' }
    ],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_chat',
    type: 'trigger',
    label: 'On Chat',
    icon: 'message-square',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок пишет в чат',
    tags: ['chat', 'чат', 'сообщение'],
    fields: [
      { key: 'contains', label: 'Содержит текст', type: 'string', placeholder: 'Оставить пустым', defaultValue: '' }
    ],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_damage',
    type: 'trigger',
    label: 'On Damage',
    icon: 'heart',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок получает урон',
    tags: ['damage', 'урон'],
    fields: [],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_heal',
    type: 'trigger',
    label: 'On Heal',
    icon: 'heart-plus',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок лечится',
    tags: ['heal', 'лечение'],
    fields: [],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_respawn',
    type: 'trigger',
    label: 'On Respawn',
    icon: 'refresh-ccw',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок возрождается',
    tags: ['respawn', 'возрождение'],
    fields: [],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_pickup',
    type: 'trigger',
    label: 'On Pickup',
    icon: 'hand',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок подбирает предмет',
    tags: ['pickup', 'подбор'],
    fields: [
      { key: 'item', label: 'Предмет (опционально)', type: 'string', placeholder: 'diamond', defaultValue: '' }
    ],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_drop',
    type: 'trigger',
    label: 'On Drop',
    icon: 'arrow-down',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок выбрасывает предмет',
    tags: ['drop', 'выброс'],
    fields: [],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_world_change',
    type: 'trigger',
    label: 'On World Change',
    icon: 'globe',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок меняет мир',
    tags: ['world', 'мир', 'change'],
    fields: [],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_region_enter',
    type: 'trigger',
    label: 'On Region Enter',
    icon: 'arrow-right-circle',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок входит в регион (WorldGuard)',
    tags: ['region', 'регион', 'worldguard'],
    fields: [
      { key: 'region', label: 'Название региона', type: 'string', placeholder: 'spawn', defaultValue: '' }
    ],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_region_leave',
    type: 'trigger',
    label: 'On Region Leave',
    icon: 'arrow-left-circle',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок покидает регион (WorldGuard)',
    tags: ['region', 'регион', 'worldguard'],
    fields: [
      { key: 'region', label: 'Название региона', type: 'string', placeholder: 'spawn', defaultValue: '' }
    ],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'on_command',
    type: 'trigger',
    label: 'On Command',
    icon: 'terminal',
    color: '#F59E0B',
    description: 'Срабатывает когда игрок вводит команду',
    tags: ['command', 'команда'],
    fields: [
      { key: 'command', label: 'Команда (без /)', type: 'string', placeholder: 'heal', defaultValue: '' },
      { key: 'aliases', label: 'Псевдонимы (через запятую)', type: 'string', placeholder: 'health, h', defaultValue: '' }
    ],
    hasInput: false,
    hasOutput: true
  },
  {
    id: 'every_timer',
    type: 'trigger',
    label: 'Every (Timer)',
    icon: 'clock',
    color: '#F59E0B',
    description: 'Повторяющееся событие с интервалом',
    tags: ['timer', 'таймер', 'every'],
    fields: [
      { key: 'interval', label: 'Интервал', type: 'number', defaultValue: 5 },
      { key: 'unit', label: 'Единица', type: 'select', defaultValue: 'seconds',
        options: [
          { label: 'Секунды', value: 'seconds' },
          { label: 'Минуты', value: 'minutes' },
          { label: 'Тики', value: 'ticks' }
        ]
      }
    ],
    hasInput: false,
    hasOutput: true
  }
]
