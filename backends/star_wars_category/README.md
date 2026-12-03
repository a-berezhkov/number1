# Star Wars REST API

Учебный backend на **Express + Sequelize + SQLite**. Две связанные сущности: категории и персонажи.

- CORS открыт для всех источников (`app.use(cors())`).
- При первом запуске (если нет ни одной категории) БД автоматически заполняется seed-данными.
- Файл БД `database.db` создаётся автоматически рядом с `server.js` и игнорируется git.

## Структура проекта

```
star_wars_category/
├── server.js          # точка входа: middleware, роуты, sync БД, seeds
├── database.js        # подключение Sequelize (SQLite)
├── models/index.js    # модели Category и Character и связь между ними
├── routes/crud.js     # универсальный CRUD-роутер
├── seeds/data.js      # стартовые данные
└── package.json
```

## Установка и запуск

```bash
npm install
npm start        # обычный запуск
npm run dev      # с автоперезагрузкой (nodemon)
```

Сервер: `http://localhost:3000`. Порт можно изменить: `PORT=4000 npm start`.

Чтобы сбросить данные к seeds — остановите сервер и удалите `database.db`.

## Модели данных

### Category

| Поле | Тип | Описание |
|---|---|---|
| `id` | integer | автоинкремент, PK |
| `name` | string | **обязательное**, уникальное |
| `description` | text | необязательное |
| `createdAt`, `updatedAt` | datetime | заполняются автоматически |

### Character

| Поле | Тип | Описание |
|---|---|---|
| `id` | integer | автоинкремент, PK |
| `name` | string | **обязательное** |
| `species` | string | вид (Human, Wookiee, Droid...) |
| `homeworld` | string | родная планета |
| `description` | text | описание |
| `imageUrl` | string | ссылка на картинку |
| `categoryId` | integer | FK на `Category.id`, может быть `null` |
| `createdAt`, `updatedAt` | datetime | заполняются автоматически |

### Связь

`Category` 1 — N `Character`. При удалении категории её персонажи **не удаляются**: у них `categoryId` становится `null`.

## API

Базовый URL: `http://localhost:3000`

### Категории — `/api/categories`

| Метод | URL | Описание | Успех |
|---|---|---|---|
| GET | `/api/categories` | список всех категорий | 200 |
| GET | `/api/categories/:id` | категория по id | 200 |
| GET | `/api/categories/:id/characters` | персонажи категории | 200 |
| POST | `/api/categories` | создать категорию | 201 |
| PUT | `/api/categories/:id` | обновить (достаточно передать изменяемые поля) | 200 |
| DELETE | `/api/categories/:id` | удалить категорию | 200 |
| DELETE | `/api/categories` | удалить все категории | 200 |

Тело POST/PUT:

```json
{ "name": "Mandalorians", "description": "Воины с планеты Мандалор" }
```

### Персонажи — `/api/characters`

| Метод | URL | Описание | Успех |
|---|---|---|---|
| GET | `/api/characters` | список всех персонажей (с вложенной `category`) | 200 |
| GET | `/api/characters?categoryId=1` | фильтр по категории | 200 |
| GET | `/api/characters/:id` | персонаж по id | 200 |
| POST | `/api/characters` | создать персонажа | 201 |
| PUT | `/api/characters/:id` | обновить | 200 |
| DELETE | `/api/characters/:id` | удалить персонажа | 200 |
| DELETE | `/api/characters` | удалить всех персонажей | 200 |

Тело POST/PUT:

```json
{
  "name": "Ahsoka Tano",
  "species": "Togruta",
  "homeworld": "Shili",
  "description": "Бывшая падаван Энакина",
  "imageUrl": "https://example.com/ahsoka.png",
  "categoryId": 1
}
```

Пример ответа `GET /api/characters/1`:

```json
{
  "id": 1,
  "name": "Luke Skywalker",
  "species": "Human",
  "homeworld": "Tatooine",
  "description": "Фермер, ставший последним джедаем.",
  "imageUrl": null,
  "categoryId": 1,
  "createdAt": "2026-12-03T10:00:00.000Z",
  "updatedAt": "2026-12-03T10:00:00.000Z",
  "category": { "id": 1, "name": "Jedi", "description": "..." }
}
```

### Прочее

- `GET /health` → `{ "status": "OK" }`

## Ошибки

Формат: `{ "error": "сообщение" }`

| Код | Когда |
|---|---|
| 400 | не передано обязательное поле, нарушена уникальность `name` категории, несуществующий `categoryId` |
| 404 | запись с таким `id` не найдена |
| 500 | внутренняя ошибка сервера |

## Seed-данные

Файл `seeds/data.js`: 5 категорий (Jedi, Sith, Rebels, Droids, Bounty Hunters) и 13 персонажей, распределённых по ним.

## Примеры (curl)

```bash
# все персонажи
curl http://localhost:3000/api/characters

# персонажи категории Jedi
curl "http://localhost:3000/api/characters?categoryId=1"

# создать категорию
curl -X POST http://localhost:3000/api/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Mandalorians"}'

# создать персонажа
curl -X POST http://localhost:3000/api/characters \
  -H "Content-Type: application/json" \
  -d '{"name":"Ahsoka Tano","species":"Togruta","categoryId":1}'

# обновить персонажа
curl -X PUT http://localhost:3000/api/characters/1 \
  -H "Content-Type: application/json" \
  -d '{"homeworld":"Ahch-To"}'

# удалить персонажа
curl -X DELETE http://localhost:3000/api/characters/1
```

## Использование с frontend (fetch)

```js
const API = 'http://localhost:3000/api';

const characters = await fetch(`${API}/characters`).then((r) => r.json());

await fetch(`${API}/characters`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Ahsoka Tano', categoryId: 1 }),
});
```
