# ⛏ Skript Constructor

**License:** MIT &middot; **Electron** &middot; **React** &middot; **TypeScript**

Визуальный конструктор **Skript** скриптов для Minecraft серверов. Создавайте скрипты без кода — соединяйте блоки на канвасе и генерируйте готовый `.sk` файл.

---

## Возможности

- 🎨 **Визуальный редактор** — Drag-and-drop блоки, соединение линиями через кружки
- 📦 **70+ блоков** — Триггеры, действия, условия, переменные, GUI, команды
- 🔄 **Генерация кода** — Экспорт в готовый Skript-синтаксис (`.sk`)
- 📂 **Сохранение проектов** — Автосохранение, загрузка проектов
- 🧩 **3 готовых шаблона** — Welcome Message, Join Kit, VIP Command
- ↩️ **Undo / Redo** — Отмена и повтор действий
- 🖥️ **Electron приложение** — Работает на Windows

---

## Установка

### Готовый билд (Windows)

Скачайте последний релиз: [Releases](https://github.com/vleasy/skript-constructor/releases)

### Из исходников

```bash
git clone https://github.com/vleasy/skript-constructor.git
cd skript-constructor
npm install
npm run dev
```

---

## Как пользоваться

1. Выберите **шаблон** или начните с **чистого листа**
2. Перетащите **триггер** (жёлтый блок) из левой панели на канвас — это начало скрипта
3. Добавьте **действия**, **условия** и другие блоки
4. Соедините блоки через **кружки** по бокам (drag с кружка на кружок)
5. Настройте параметры блока в **правой панели**
6. Нажмите **Copy Code** для копирования сгенерированного `.sk` кода
7. Вставьте код в `scripts/` папку на Minecraft сервере и перезагрузите Skript

---

## Типы блоков

| Категория | Цвет | Описание |
|-----------|------|----------|
| ⚡ Триггеры | Жёлтый | События (on join, on death, on command, timer и др.) |
| ▶️ Действия | Голубой | Отправка сообщений, выдача предметов, телепорт, эффекты |
| 🔀 Условия | Красный | Проверки (permission, предмет, здоровье, шанс и др.) |
| 📊 Переменные | Фиолетовый | Глобальные/локальные переменные, списки, циклы |
| 🖼️ GUI | Оранжевый | Кастомные меню (виртуальные сундуки) |
| ⌨️ Команды | Зелёный | Регистрация команд, кулдаун, tab completer |

---

## Технологии

- **Frontend:** React 18 + TypeScript + Tailwind CSS
- **Flow Editor:** @xyflow/react v12
- **State:** Zustand v5
- **Desktop:** Electron 33 + electron-vite
- **Icons:** Lucide React
- **Генерация:** Skript-синтаксис

---

## Структура проекта

```
skript-constructor/
├── src/
│   ├── main/                  # Electron main process
│   │   ├── index.ts           # Window creation, menu
│   │   ├── ipc.ts             # IPC handlers
│   │   └── project-manager.ts # CRUD projects
│   ├── preload/               # Context bridge
│   └── renderer/              # React UI
│       └── src/
│           ├── types/         # TypeScript типы (блоки, проекты)
│           ├── data/          # Определения блоков + шаблоны
│           ├── store/         # Zustand store (editor, project)
│           ├── components/    # UI компоненты
│           ├── nodes/         # Кастомные узлы (BlockNode, GroupNode)
│           ├── edges/         # Кастомные рёбра (DiscordEdge)
│           └── generators/    # Генерация Skript-кода
├── .opencode/                 # Конфигурация opencode
└── wiki.html                  # Вики-документация
```

---

## Команды

| Команда | Описание |
|---------|----------|
| `npm run dev` | Запуск в режиме разработки |
| `npm run build` | Сборка renderer + main |
| `npm run build:win` | Сборка + NSIS установщик |
| `npm run preview` | Превью production сборки |

---

## Лицензия

MIT
