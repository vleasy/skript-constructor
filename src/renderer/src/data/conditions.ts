import type { BlockDefinition } from '../types'

export const conditions: BlockDefinition[] = [
  {
    id: 'has_permission',
    type: 'condition',
    label: 'Has Permission',
    icon: 'shield-check',
    color: '#EF4444',
    description: 'Проверяет есть ли у игрока разрешение',
    tags: ['permission', 'права', 'пермишен'],
    fields: [
      { key: 'permission', label: 'Название права', type: 'string', placeholder: 'vip.use', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: false,
    branches: ['true', 'false']
  },
  {
    id: 'has_item',
    type: 'condition',
    label: 'Has Item',
    icon: 'backpack',
    color: '#EF4444',
    description: 'Проверяет есть ли у игрока предмет в инвентаре',
    tags: ['item', 'предмет', 'инвентарь'],
    fields: [
      { key: 'material', label: 'Материал', type: 'string', placeholder: 'diamond', defaultValue: '' },
      { key: 'amount', label: 'Количество', type: 'number', defaultValue: 1 }
    ],
    hasInput: true,
    hasOutput: false,
    branches: ['true', 'false']
  },
  {
    id: 'in_region',
    type: 'condition',
    label: 'Is In Region',
    icon: 'map-pin',
    color: '#EF4444',
    description: 'Проверяет находится ли игрок в регионе WorldGuard',
    tags: ['region', 'регион', 'worldguard'],
    fields: [
      { key: 'region', label: 'Название региона', type: 'string', placeholder: 'spawn', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: false,
    branches: ['true', 'false']
  },
  {
    id: 'player_health',
    type: 'condition',
    label: 'Player Health',
    icon: 'heart',
    color: '#EF4444',
    description: 'Проверяет здоровье игрока',
    tags: ['health', 'здоровье'],
    fields: [
      { key: 'operator', label: 'Оператор', type: 'select', defaultValue: '>',
        options: [
          { label: 'Больше (>)', value: '>' },
          { label: 'Меньше (<)', value: '<' },
          { label: 'Равно (==)', value: '==' },
          { label: 'Больше или равно (>=)', value: '>=' },
          { label: 'Меньше или равно (<=)', value: '<=' }
        ]
      },
      { key: 'value', label: 'Значение', type: 'number', defaultValue: 10 }
    ],
    hasInput: true,
    hasOutput: false,
    branches: ['true', 'false']
  },
  {
    id: 'gamemode_check',
    type: 'condition',
    label: 'Gamemode Check',
    icon: 'controller',
    color: '#EF4444',
    description: 'Проверяет режим игры игрока',
    tags: ['gamemode', 'режим'],
    fields: [
      { key: 'gamemode', label: 'Режим', type: 'select', defaultValue: 'survival',
        options: [
          { label: 'Выживание', value: 'survival' },
          { label: 'Креатив', value: 'creative' },
          { label: 'Приключения', value: 'adventure' },
          { label: 'Наблюдение', value: 'spectator' }
        ]
      }
    ],
    hasInput: true,
    hasOutput: false,
    branches: ['true', 'false']
  },
  {
    id: 'is_online',
    type: 'condition',
    label: 'Is Online',
    icon: 'wifi',
    color: '#EF4444',
    description: 'Проверяет онлайн ли игрок',
    tags: ['online', 'онлайн'],
    fields: [
      { key: 'player', label: 'Имя игрока', type: 'string', placeholder: 'Steve', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: false,
    branches: ['true', 'false']
  },
  {
    id: 'random_chance',
    type: 'condition',
    label: 'Random Chance',
    icon: 'dice-6',
    color: '#EF4444',
    description: 'Случайный шанс в процентах',
    tags: ['random', 'шанс', 'случайно'],
    fields: [
      { key: 'percent', label: 'Шанс (%)', type: 'number', defaultValue: 50 }
    ],
    hasInput: true,
    hasOutput: false,
    branches: ['true', 'false']
  },
  {
    id: 'is_time',
    type: 'condition',
    label: 'Is Time',
    icon: 'sun',
    color: '#EF4444',
    description: 'Проверяет время суток',
    tags: ['time', 'время', 'день', 'ночь'],
    fields: [
      { key: 'time', label: 'Время', type: 'select', defaultValue: 'day',
        options: [
          { label: 'День', value: 'day' },
          { label: 'Ночь', value: 'night' }
        ]
      }
    ],
    hasInput: true,
    hasOutput: false,
    branches: ['true', 'false']
  },
  {
    id: 'is_weather',
    type: 'condition',
    label: 'Is Weather',
    icon: 'cloud',
    color: '#EF4444',
    description: 'Проверяет погоду',
    tags: ['weather', 'погода'],
    fields: [
      { key: 'weather', label: 'Погода', type: 'select', defaultValue: 'clear',
        options: [
          { label: 'Ясно', value: 'clear' },
          { label: 'Дождь', value: 'rain' },
          { label: 'Гроза', value: 'thunder' }
        ]
      }
    ],
    hasInput: true,
    hasOutput: false,
    branches: ['true', 'false']
  },
  {
    id: 'entity_type_check',
    type: 'condition',
    label: 'Entity Type Check',
    icon: 'bug',
    color: '#EF4444',
    description: 'Проверяет тип сущности',
    tags: ['entity', 'сущность', 'моб'],
    fields: [
      { key: 'entity_type', label: 'Тип сущности', type: 'string', placeholder: 'zombie', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: false,
    branches: ['true', 'false']
  },
  {
    id: 'variable_is_set',
    type: 'condition',
    label: 'Variable Is Set',
    icon: 'check-circle',
    color: '#EF4444',
    description: 'Проверяет установлена ли переменная',
    tags: ['variable', 'переменная'],
    fields: [
      { key: 'variable', label: 'Имя переменной', type: 'string', placeholder: '{my_var}', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: false,
    branches: ['true', 'false']
  },
  {
    id: 'compare_values',
    type: 'condition',
    label: 'Compare Values',
    icon: 'equal',
    color: '#EF4444',
    description: 'Сравнивает два значения',
    tags: ['compare', 'сравнение'],
    fields: [
      { key: 'a', label: 'Значение A', type: 'string', placeholder: '{var}', defaultValue: '' },
      { key: 'operator', label: 'Оператор', type: 'select', defaultValue: '=',
        options: [
          { label: 'Равно (=)', value: '=' },
          { label: 'Не равно (!=)', value: '!=' },
          { label: 'Больше (>)', value: '>' },
          { label: 'Меньше (<)', value: '<' },
          { label: 'Больше или равно (>=)', value: '>=' },
          { label: 'Меньше или равно (<=)', value: '<=' }
        ]
      },
      { key: 'b', label: 'Значение B', type: 'string', placeholder: '10', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: false,
    branches: ['true', 'false']
  }
]
