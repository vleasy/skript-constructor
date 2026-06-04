import type { BlockDefinition } from '../types'

export const actions: BlockDefinition[] = [
  {
    id: 'give_item',
    type: 'action',
    label: 'Give Item',
    icon: 'gift',
    color: '#06B6D4',
    description: 'Выдаёт предмет игроку',
    tags: ['give', 'выдать', 'item'],
    fields: [
      { key: 'material', label: 'Материал', type: 'string', placeholder: 'diamond', defaultValue: '' },
      { key: 'amount', label: 'Количество', type: 'number', defaultValue: 1 }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'remove_item',
    type: 'action',
    label: 'Remove Item',
    icon: 'trash-2',
    color: '#06B6D4',
    description: 'Забирает предмет у игрока',
    tags: ['remove', 'забрать', 'item'],
    fields: [
      { key: 'material', label: 'Материал', type: 'string', placeholder: 'diamond', defaultValue: '' },
      { key: 'amount', label: 'Количество', type: 'number', defaultValue: 1 }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'teleport',
    type: 'action',
    label: 'Teleport',
    icon: 'navigation',
    color: '#06B6D4',
    description: 'Телепортирует игрока',
    tags: ['teleport', 'телепорт'],
    fields: [
      { key: 'target', label: 'Куда', type: 'string', placeholder: 'world, 0, 64, 0', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'execute_command',
    type: 'action',
    label: 'Execute Command',
    icon: 'terminal',
    color: '#06B6D4',
    description: 'Выполняет команду от имени игрока или консоли',
    tags: ['command', 'команда'],
    fields: [
      { key: 'executor', label: 'От кого', type: 'select', defaultValue: 'console',
        options: [
          { label: 'Консоль', value: 'console' },
          { label: 'Игрок', value: 'player' }
        ]
      },
      { key: 'command', label: 'Команда', type: 'string', placeholder: 'say Привет!', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'play_sound',
    type: 'action',
    label: 'Play Sound',
    icon: 'volume-2',
    color: '#06B6D4',
    description: 'Проигрывает звук игроку',
    tags: ['sound', 'звук'],
    fields: [
      { key: 'sound', label: 'Sound name', type: 'string', placeholder: 'entity.experience_orb.pickup', defaultValue: '' },
      { key: 'volume', label: 'Громкость', type: 'number', defaultValue: 1.0 }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'spawn_entity',
    type: 'action',
    label: 'Spawn Entity',
    icon: 'rabbit',
    color: '#06B6D4',
    description: 'Спавнит сущность',
    tags: ['spawn', 'спавн', 'entity'],
    fields: [
      { key: 'entity_type', label: 'Тип сущности', type: 'string', placeholder: 'zombie', defaultValue: '' },
      { key: 'location', label: 'Локация (опционально)', type: 'string', placeholder: 'location of player', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'kill_entity',
    type: 'action',
    label: 'Kill Entity',
    icon: 'sword',
    color: '#06B6D4',
    description: 'Убивает сущность',
    tags: ['kill', 'убить', 'entity'],
    fields: [
      { key: 'target', label: 'Сущность', type: 'string', placeholder: 'target entity', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: false
  },
  {
    id: 'heal_player',
    type: 'action',
    label: 'Heal Player',
    icon: 'heart-plus',
    color: '#06B6D4',
    description: 'Лечит игрока',
    tags: ['heal', 'лечить'],
    fields: [
      { key: 'amount', label: 'Количество хп', type: 'number', defaultValue: 10 }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'damage_player',
    type: 'action',
    label: 'Damage Player',
    icon: 'heart-off',
    color: '#06B6D4',
    description: 'Наносит урон игроку',
    tags: ['damage', 'урон'],
    fields: [
      { key: 'amount', label: 'Количество хп', type: 'number', defaultValue: 5 }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'set_gamemode',
    type: 'action',
    label: 'Set Gamemode',
    icon: 'controller',
    color: '#06B6D4',
    description: 'Меняет режим игры игроку',
    tags: ['gamemode', 'режим'],
    fields: [
      { key: 'gamemode', label: 'Режим', type: 'select', defaultValue: 'creative',
        options: [
          { label: 'Выживание', value: 'survival' },
          { label: 'Креатив', value: 'creative' },
          { label: 'Приключения', value: 'adventure' },
          { label: 'Наблюдение', value: 'spectator' }
        ]
      }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'set_health',
    type: 'action',
    label: 'Set Health',
    icon: 'heart',
    color: '#06B6D4',
    description: 'Устанавливает здоровье игроку',
    tags: ['health', 'здоровье'],
    fields: [
      { key: 'amount', label: 'Количество хп', type: 'number', defaultValue: 20 }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'set_food',
    type: 'action',
    label: 'Set Food Level',
    icon: 'apple',
    color: '#06B6D4',
    description: 'Устанавливает уровень сытости',
    tags: ['food', 'еда', 'сытость'],
    fields: [
      { key: 'level', label: 'Уровень', type: 'number', defaultValue: 20 }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'set_fly',
    type: 'action',
    label: 'Set Fly Mode',
    icon: 'plane',
    color: '#06B6D4',
    description: 'Включает или выключает полёт игроку',
    tags: ['fly', 'полёт'],
    fields: [
      { key: 'state', label: 'Состояние', type: 'select', defaultValue: 'true',
        options: [
          { label: 'Включить', value: 'true' },
          { label: 'Выключить', value: 'false' }
        ]
      }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'clear_inventory',
    type: 'action',
    label: 'Clear Inventory',
    icon: 'trash-2',
    color: '#06B6D4',
    description: 'Очищает инвентарь игрока',
    tags: ['inventory', 'инвентарь', 'clear'],
    fields: [],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'clear_chat',
    type: 'action',
    label: 'Clear Chat',
    icon: 'message-square-off',
    color: '#06B6D4',
    description: 'Очищает чат игроку',
    tags: ['chat', 'чат', 'clear'],
    fields: [],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'kick_player',
    type: 'action',
    label: 'Kick Player',
    icon: 'user-x',
    color: '#06B6D4',
    description: 'Выгоняет игрока с сервера',
    tags: ['kick', 'кик'],
    fields: [
      { key: 'reason', label: 'Причина', type: 'string', placeholder: 'Нарушение правил', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: false
  },
  {
    id: 'ban_player',
    type: 'action',
    label: 'Ban Player',
    icon: 'ban',
    color: '#06B6D4',
    description: 'Банит игрока',
    tags: ['ban', 'бан'],
    fields: [
      { key: 'reason', label: 'Причина', type: 'string', placeholder: 'Нарушение правил', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: false
  },
  {
    id: 'burn_player',
    type: 'action',
    label: 'Burn Player',
    icon: 'flame',
    color: '#06B6D4',
    description: 'Поджигает игрока',
    tags: ['burn', 'огонь', 'поджечь'],
    fields: [
      { key: 'seconds', label: 'Секунд', type: 'number', defaultValue: 5 }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'strike_lightning',
    type: 'action',
    label: 'Strike Lightning',
    icon: 'zap',
    color: '#06B6D4',
    description: 'Ударяет молнией',
    tags: ['lightning', 'молния'],
    fields: [
      { key: 'target', label: 'Цель', type: 'string', placeholder: 'player', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'set_block',
    type: 'action',
    label: 'Set Block',
    icon: 'cube',
    color: '#06B6D4',
    description: 'Устанавливает блок',
    tags: ['block', 'блок', 'set'],
    fields: [
      { key: 'location', label: 'Локация', type: 'string', placeholder: 'location of player', defaultValue: '' },
      { key: 'material', label: 'Материал', type: 'string', placeholder: 'stone', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'remove_block',
    type: 'action',
    label: 'Remove Block',
    icon: 'trash-2',
    color: '#06B6D4',
    description: 'Удаляет блок',
    tags: ['block', 'блок', 'remove'],
    fields: [
      { key: 'location', label: 'Локация', type: 'string', placeholder: 'location of player', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'add_potion',
    type: 'action',
    label: 'Add Potion Effect',
    icon: 'flask-conical',
    color: '#06B6D4',
    description: 'Добавляет эффект зелья игроку',
    tags: ['potion', 'зелье', 'effect'],
    fields: [
      { key: 'effect', label: 'Эффект', type: 'string', placeholder: 'speed', defaultValue: '' },
      { key: 'duration', label: 'Длительность (сек)', type: 'number', defaultValue: 30 },
      { key: 'amplifier', label: 'Уровень', type: 'number', defaultValue: 1 }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'remove_potion',
    type: 'action',
    label: 'Remove Potion Effect',
    icon: 'flask-conical-off',
    color: '#06B6D4',
    description: 'Убирает эффект зелья у игрока',
    tags: ['potion', 'зелье', 'remove'],
    fields: [
      { key: 'effect', label: 'Эффект', type: 'string', placeholder: 'speed', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'open_gui',
    type: 'action',
    label: 'Open GUI',
    icon: 'layout-grid',
    color: '#06B6D4',
    description: 'Открывает кастомное меню (GUI) игроку',
    tags: ['gui', 'меню', 'open'],
    fields: [
      { key: 'gui_name', label: 'Название GUI', type: 'string', placeholder: 'my_menu', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'wait',
    type: 'action',
    label: 'Delay / Wait',
    icon: 'hourglass',
    color: '#06B6D4',
    description: 'Пауза на указанное время (задержка перед следующим действием)',
    tags: ['wait', 'пауза', 'delay', 'задержка'],
    fields: [
      { key: 'duration', label: 'Длительность', type: 'number', defaultValue: 2 },
      { key: 'unit', label: 'Единица', type: 'select', defaultValue: 'seconds',
        options: [
          { label: 'Секунды', value: 'seconds' },
          { label: 'Тики', value: 'ticks' }
        ]
      }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'message_player',
    type: 'action',
    label: 'Message Player',
    icon: 'message-circle',
    color: '#06B6D4',
    description: 'Отправляет сообщение от сервера конкретному игроку',
    tags: ['message', 'сообщение', 'msg', 'player', 'игрок'],
    fields: [
      { key: 'text', label: 'Текст сообщения', type: 'string', placeholder: '&aПривет, %player%!', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'broadcast_message',
    type: 'action',
    label: 'Broadcast to All',
    icon: 'megaphone',
    color: '#06B6D4',
    description: 'Отправляет сообщение всем игрокам на сервере',
    tags: ['broadcast', 'всем', 'сообщение', 'сервер'],
    fields: [
      { key: 'text', label: 'Текст', type: 'string', placeholder: '&cВнимание всем!', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  },
  {
    id: 'admin_command',
    type: 'action',
    label: 'Admin Command (Target)',
    icon: 'shield',
    color: '#06B6D4',
    description: 'Администратор выполняет команду, применённую к другому игроку (/heal <ник>, /feed <ник>, /gamemode <режим> <ник>)',
    tags: ['admin', 'команда', 'adm', 'target', 'админ', 'другой', 'игрок'],
    fields: [
      { key: 'base_command', label: 'Основа команды', type: 'select', defaultValue: 'heal',
        options: [
          { label: '/heal <игрок>', value: 'heal' },
          { label: '/feed <игрок>', value: 'feed' },
          { label: '/fly <игрок>', value: 'fly' },
          { label: '/gamemode <режим> <игрок>', value: 'gamemode' },
          { label: '/kill <игрок>', value: 'kill' },
          { label: '/clear <игрок>', value: 'clear' },
          { label: '/kick <игрок>', value: 'kick' },
          { label: '/ban <игрок>', value: 'ban' },
          { label: '/teleport <игрок> куда', value: 'teleport' },
          { label: '/give <игрок> предмет количество', value: 'give' },
          { label: '/custom (свой текст)', value: 'custom' }
        ]
      },
      { key: 'custom_cmd', label: 'Своя команда (если custom)', type: 'string', placeholder: 'say Привет %target%', defaultValue: '' },
      { key: 'target_player', label: 'Ник игрока (цель)', type: 'string', placeholder: 'Player или %arg-1%', defaultValue: '%arg-1%' },
      { key: 'gamemode_val', label: 'Режим (если gamemode)', type: 'select', defaultValue: 'creative',
        options: [
          { label: 'survival', value: 'survival' },
          { label: 'creative', value: 'creative' },
          { label: 'adventure', value: 'adventure' },
          { label: 'spectator', value: 'spectator' }
        ]
      },
      { key: 'extra_arg', label: 'Доп. аргумент', type: 'string', placeholder: 'количество и т.д.', defaultValue: '' }
    ],
    hasInput: true,
    hasOutput: true
  }
]
