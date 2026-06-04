import type { BlockDefinition } from '../types'

export const variables: BlockDefinition[] = [
  {
    id: 'set_variable',
    type: 'variable',
    label: 'Set Variable',
    icon: 'save',
    color: '#7C3AED',
    description: 'Устанавливает значение переменной',
    tags: ['variable', 'переменная', 'set'],
    fields: [
      { key: 'name', label: 'Имя переменной', type: 'string', placeholder: '{my_var} или {_local}', defaultValue: '' },
      { key: 'value', label: 'Значение', type: 'string', placeholder: 'значение', defaultValue: '' },
      { key: 'scope', label: 'Тип', type: 'select', defaultValue: 'global',
        options: [
          { label: 'Глобальная {var}', value: 'global' },
          { label: 'Локальная {_var}', value: 'local' }
        ]
      }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'delete_variable',
    type: 'variable',
    label: 'Delete Variable',
    icon: 'trash-2',
    color: '#7C3AED',
    description: 'Удаляет переменную',
    tags: ['variable', 'переменная', 'delete'],
    fields: [
      { key: 'name', label: 'Имя переменной', type: 'string', placeholder: '{my_var}', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'add_to_variable',
    type: 'variable',
    label: 'Add To Variable',
    icon: 'plus-circle',
    color: '#7C3AED',
    description: 'Прибавляет число к переменной',
    tags: ['variable', 'переменная', 'math', 'add'],
    fields: [
      { key: 'name', label: 'Имя переменной', type: 'string', placeholder: '{my_var}', defaultValue: '' },
      { key: 'value', label: 'Сколько', type: 'string', placeholder: '5', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'remove_from_variable',
    type: 'variable',
    label: 'Remove From Variable',
    icon: 'minus-circle',
    color: '#7C3AED',
    description: 'Отнимает число от переменной',
    tags: ['variable', 'переменная', 'math', 'remove'],
    fields: [
      { key: 'name', label: 'Имя переменной', type: 'string', placeholder: '{my_var}', defaultValue: '' },
      { key: 'value', label: 'Сколько', type: 'string', placeholder: '5', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'list_add',
    type: 'variable',
    label: 'List Add',
    icon: 'list-plus',
    color: '#7C3AED',
    description: 'Добавляет элемент в список',
    tags: ['list', 'список', 'add'],
    fields: [
      { key: 'list', label: 'Имя списка', type: 'string', placeholder: '{list::*}', defaultValue: '' },
      { key: 'value', label: 'Значение', type: 'string', placeholder: 'элемент', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'list_remove',
    type: 'variable',
    label: 'List Remove',
    icon: 'list-minus',
    color: '#7C3AED',
    description: 'Удаляет элемент из списка',
    tags: ['list', 'список', 'remove'],
    fields: [
      { key: 'list', label: 'Имя списка', type: 'string', placeholder: '{list::*}', defaultValue: '' },
      { key: 'value', label: 'Значение', type: 'string', placeholder: 'элемент', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'loop_players',
    type: 'variable',
    label: 'Loop Players',
    icon: 'users',
    color: '#7C3AED',
    description: 'Цикл по всем игрокам',
    tags: ['loop', 'цикл', 'players'],
    fields: [],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'loop_entities',
    type: 'variable',
    label: 'Loop Entities',
    icon: 'rabbit',
    color: '#7C3AED',
    description: 'Цикл по всем сущностям',
    tags: ['loop', 'цикл', 'entities'],
    fields: [],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'loop_list',
    type: 'variable',
    label: 'Loop List',
    icon: 'list',
    color: '#7C3AED',
    description: 'Цикл по элементам списка',
    tags: ['loop', 'цикл', 'list'],
    fields: [
      { key: 'list', label: 'Имя списка', type: 'string', placeholder: '{list::*}', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  }
]
