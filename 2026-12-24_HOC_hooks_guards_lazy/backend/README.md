# Походы Смешариков: сервер API 🌼

Лабораторная работа (пересдача), React. Этот файл — точка входа. Вся справочная информация лежит в папке **[docs/](docs/)** и доступна **без интернета**: откройте нужную страницу в VS Code (предпросмотр Markdown: `Ctrl+Shift+V`) или в браузере.

С чего начать работу по шагам — файл **«С_чего_начать.md»** в корне архива.

## Запуск сервера

Нужен Node.js 18 или новее (`node -v`).

```bash
cd backend
npm install     # один раз
npm run seed    # (по желанию) заполнить базу стартовыми данными заново
npm start       # сервер: http://localhost:3000
```

Проверка: откройте в браузере `http://localhost:3000/trips` — должен появиться JSON со списком походов. Подробнее о запуске, настройках и данных: [docs/01-api.md](docs/01-api.md).

## Справочник (папка docs)

| Страница | О чём |
|---|---|
| [01. Сервер API: запуск, данные, запросы](docs/01-api.md) | запуск и `npm run seed`, `.env` сервера, CORS, поля персонажа и похода, все запросы с примерами запросов и ответов, коды ответов |
| [02. Vite: проект на React и файл .env](docs/02-vite-env.md) | создание проекта, структура, команды, подключение стилей, `.env` и `import.meta.env.VITE_...`, `.env.example`, `.gitignore` |
| [03. Слой API: fetch и axios](docs/03-api-layer.md) | файл `api.js`, методы GET/POST/PUT/PATCH/DELETE, `Content-Type`, `JSON.stringify`, query-параметры, axios |
| [04. React Router](docs/04-react-router.md) | установка, `react-router` и `react-router-dom`, `createBrowserRouter` + `RouterProvider` и `BrowserRouter`, вложенные маршруты, `Layout` + `Outlet`, `index`, `Navigate`, `Link`/`NavLink`, `useParams`, `useNavigate`, 404, `loader` |
| [05. Состояние и эффекты](docs/05-state-effects.md) | `useState`, `useEffect`, загрузка данных, индикатор загрузки и пустой список, несколько запросов, списки и `key` |
| [06. Формы](docs/06-forms.md) | управляемые поля, `<select>`, проверка на пустые поля и пробелы, одна форма для создания и редактирования, `window.confirm` |
| [07. Context и тема](docs/07-context-theme.md) | `createContext`, провайдер, `useContext`, сохранение в `localStorage`, класс темы и атрибут `data-theme` |
| [08. Частые ошибки и вопросы](docs/08-mistakes.md) | ошибки сервера, Vite, роутера, состояния, форм и темы, предупреждения в консоли, ответы на частые вопросы |

Примеры кода в справочнике нарочно на других темах: посты, авторы, книги, товары. Готового решения там нет: примеры нужно понять и применить к своим походам и персонажам.

## Запросы API: кратко

| Метод | Адрес | Что делает |
|---|---|---|
| GET | `/characters` | список персонажей |
| GET | `/characters/:id` | один персонаж |
| POST | `/characters` | создать персонажа |
| PUT | `/characters/:id` | изменить персонажа |
| DELETE | `/characters/:id` | удалить персонажа **и его походы** |
| GET | `/trips` и `/trips?characterId=1` | все походы или походы одного персонажа |
| GET | `/trips/:id` | один поход |
| POST | `/trips` | создать поход |
| PUT | `/trips/:id` | изменить поход |
| DELETE | `/trips/:id` | удалить поход |

Поля, примеры тел запросов и ответов, коды ошибок: [docs/01-api.md](docs/01-api.md).

Адрес сервера в React-приложении хранится в `.env` в переменной `VITE_API_URL` ([docs/02-vite-env.md](docs/02-vite-env.md)). CORS открыт для любых адресов, настраивать ничего не нужно.
