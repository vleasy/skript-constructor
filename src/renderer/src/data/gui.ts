import type { BlockDefinition } from '../types'

export const guiBlocks: BlockDefinition[] = [
  {
    id: 'create_gui',
    type: 'gui',
    label: 'Create GUI',
    icon: 'layout',
    color: '#F97316',
    description: 'Создаёт GUI меню с названием и размером',
    tags: ['gui', 'меню', 'create'],
    fields: [
      { key: 'name', label: 'Название', type: 'string', placeholder: 'Моё меню', defaultValue: '' },
      { key: 'rows', label: 'Ряды (1-6)', type: 'number', defaultValue: 3 },
      { key: 'id', label: 'ID меню', type: 'string', placeholder: 'my_menu', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'add_slot',
    type: 'gui',
    label: 'Add Slot',
    icon: 'grid-3x3',
    color: '#F97316',
    description: 'Добавляет предмет в слот GUI',
    tags: ['gui', 'slot', 'слот'],
    fields: [
      { key: 'gui_id', label: 'ID меню', type: 'string', placeholder: 'my_menu', defaultValue: '' },
      { key: 'slot', label: 'Номер слота (1-54)', type: 'number', defaultValue: 1 },
      { key: 'material', label: 'Материал', type: 'string', placeholder: 'diamond', defaultValue: '' },
      { key: 'name', label: 'Название предмета', type: 'string', placeholder: '&aАлмаз', defaultValue: '' },
      { key: 'lore', label: 'Описание (Lore)', type: 'string', placeholder: 'Нажми меня!', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'format_slot',
    type: 'gui',
    label: 'Format Slot',
    icon: 'copy',
    color: '#F97316',
    description: 'Заполняет слоты одинаковыми предметами',
    tags: ['gui', 'format', 'заполнить'],
    fields: [
      { key: 'gui_id', label: 'ID меню', type: 'string', placeholder: 'my_menu', defaultValue: '' },
      { key: 'material', label: 'Материал', type: 'string', placeholder: 'gray_stained_glass_pane', defaultValue: '' },
      { key: 'name', label: 'Название', type: 'string', placeholder: ' ', defaultValue: ' ' },
      { key: 'slots', label: 'Слоты (через запятую)', type: 'string', placeholder: '1, 2, 3, 4, 5, 6, 7, 8, 9', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'open_gui_to_player',
    type: 'gui',
    label: 'Open GUI to Player',
    icon: 'eye',
    color: '#F97316',
    description: 'Открывает GUI игроку',
    tags: ['gui', 'open', 'открыть'],
    fields: [
      { key: 'gui_id', label: 'ID меню', type: 'string', placeholder: 'my_menu', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'close_gui',
    type: 'gui',
    label: 'Close GUI',
    icon: 'x-square',
    color: '#F97316',
    description: 'Закрывает открытое GUI у игрока',
    tags: ['gui', 'close', 'закрыть'],
    fields: [],
    hasInput: true,
    hasOutput: true
  }
]
