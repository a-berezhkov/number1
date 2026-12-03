# Avito-like REST API (с авторизацией и ролями)

Учебный backend на **Express + Sequelize + SQLite**. Три сущности: пользователи, категории, объявления. Авторизация по **JWT** (access + refresh), три роли, модерация объявлений.

- CORS открыт для всех источников (`app.use(cors())`), заголовок `Authorization` разрешён.
- При первом запуске (если нет пользователей) БД заполняется seed-данными.
- Файл БД `database.db` создаётся рядом с `server.js` и игнорируется git. Чтобы сбросить данные — остановите сервер и удалите его.

## Структура

```
avito_category_auth/
├── server.js            # точка входа, middleware, подключение роутов, seeds
├── config.js            # секреты и сроки жизни JWT
├── database.js          # подключение Sequelize (SQLite)
├── models/index.js      # User, Category, Ad и связи
├── middleware/auth.js   # authenticate, optionalAuth, requireRole
├── routes/              # auth, categories, ads, users
└── seeds/data.js        # стартовые данные
```

## Установка и запуск

```bash
npm install
npm start        # или npm run dev (nodemon)
```

Сервер: `http://localhost:3000` (порт: `PORT=4000 npm start`).
Секреты можно задать через `JWT_ACCESS_SECRET` и `JWT_REFRESH_SECRET` (по умолчанию — dev-значения).

## Тестовые аккаунты (seeds)

| Роль | Email | Пароль | Примечание |
|---|---|---|---|
| admin | `admin@example.com` | `admin123` | |
| manager | `manager@example.com` | `manager123` | |
| manager | `manager2@example.com` | `manager123` | |
| user | `user@example.com` | `user123` | |
| user | `blocked@example.com` | `user123` | заблокирован |

Seed также содержит 5 категорий и 9 объявлений во всех статусах (5 опубликованных, 2 на модерации, 1 отклонённое с причиной, 1 черновик).

## Роли

| Роль | Возможности |
|---|---|
| `user` | просмотр каталога опубликованных объявлений и категорий |
| `manager` | создаёт, редактирует, удаляет **свои** объявления, отправляет их на модерацию, смотрит статусы. Публиковать сам не может |
| `admin` | модерация (одобрить / отклонить), управление категориями, список пользователей, блокировка/разблокировка, смена ролей |

При регистрации роль **всегда `user`** (поле `role` в запросе игнорируется). Менеджеров назначает администратор: `PATCH /api/users/:id/role`.

## Авторизация (JWT)

| Токен | Срок жизни | Назначение |
|---|---|---|
| `accessToken` | **1 час** | передаётся в заголовке `Authorization: Bearer <accessToken>` |
| `refreshToken` | **7 дней** | обмен на новую пару токенов через `/api/auth/refresh` |

Особенности:
- Пользователь загружается из БД при каждом запросе, поэтому **блокировка и смена роли действуют сразу**, даже при живом токене.
- Заблокированный пользователь получает `403 Account is blocked` при входе, обновлении токена и любом защищённом запросе.
- Refresh-токен stateless: «выход» выполняется удалением токенов на клиенте.
- Роль на frontend нужно брать из ответа `login` / `GET /api/auth/me`, а не из localStorage.

Рекомендуемая схема на клиенте: при ответе `401 Access token expired` вызвать `/api/auth/refresh`, сохранить новые токены и повторить запрос; если refresh вернул 401 — отправить на страницу входа.

## Модели

**User:** `id`, `name`, `email` (уникальный), `role` (`user|manager|admin`), `isBlocked`, `createdAt`, `updatedAt`. Хеш пароля в ответах API не возвращается.

**Category:** `id`, `name` (уникальное), `description`.

**Ad:** `id`, `title`, `description`, `price`, `city`, `imageUrl`, `status`, `rejectionReason`, `categoryId`, `authorId`, `createdAt`, `updatedAt`. В ответах содержит `category` и `author` (`id`, `name`).

### Статусы объявления

| Статус | Значение |
|---|---|
| `draft` | черновик, создан менеджером |
| `pending` | отправлено на модерацию |
| `rejected` | отклонено администратором (причина в `rejectionReason`) |
| `published` | одобрено, видно в публичном каталоге |

Переходы: `draft → pending` (submit) · `rejected → pending` (повторная отправка) · `pending → published` (approve) · `pending → rejected` (reject).
Редактировать и удалять менеджер может только `draft` и `rejected`.

## API

Столбец «Доступ»: **публично** — без токена; иначе нужен токен и указанная роль.

### Auth — `/api/auth`

| Метод | URL | Доступ | Описание |
|---|---|---|---|
| POST | `/api/auth/register` | публично | регистрация (`name`, `email`, `password` ≥ 6 символов) → `201 { user, accessToken, refreshToken }` |
| POST | `/api/auth/login` | публично | `{ email, password }` → `{ user, accessToken, refreshToken }` |
| POST | `/api/auth/refresh` | публично | `{ refreshToken }` → `{ accessToken, refreshToken }` |
| GET | `/api/auth/me` | любая роль | текущий пользователь |

### Категории — `/api/categories`

| Метод | URL | Доступ | Описание |
|---|---|---|---|
| GET | `/api/categories` | публично | список |
| GET | `/api/categories/:id` | публично | одна категория |
| POST | `/api/categories` | admin | создать (`name`, `description`) |
| PUT | `/api/categories/:id` | admin | изменить |
| DELETE | `/api/categories/:id` | admin | удалить (у объявлений `categoryId` станет `null`) |

### Объявления — `/api/ads`

| Метод | URL | Доступ | Описание |
|---|---|---|---|
| GET | `/api/ads` | публично | **только опубликованные**. Фильтры: `categoryId`, `q` (поиск по названию), `minPrice`, `maxPrice` |
| GET | `/api/ads/:id` | публично / автор / admin | опубликованное — всем; остальные статусы — автору и админу, иначе 404 |
| GET | `/api/ads/my` | manager | свои объявления всех статусов (`?status=`) |
| POST | `/api/ads` | manager | создать (`title`, `price` обязательны; `description`, `city`, `imageUrl`, `categoryId`). Всегда `draft` |
| PUT | `/api/ads/:id` | manager (автор) | изменить `draft`/`rejected`, иначе 409 |
| POST | `/api/ads/:id/submit` | manager (автор) | отправить на модерацию (`draft`/`rejected` → `pending`) |
| DELETE | `/api/ads/:id` | manager (свои `draft`/`rejected`), admin (любые) | удалить |
| GET | `/api/ads/moderation` | admin | очередь модерации, по умолчанию `status=pending` |
| POST | `/api/ads/:id/approve` | admin | одобрить и опубликовать (только из `pending`) |
| POST | `/api/ads/:id/reject` | admin | отклонить, тело `{ "reason": "..." }` (только из `pending`) |

Тело создания/изменения:

```json
{
  "title": "iPhone 13",
  "description": "Отличное состояние",
  "price": 45000,
  "city": "Москва",
  "imageUrl": "https://example.com/phone.jpg",
  "categoryId": 1
}
```

### Пользователи — `/api/users` (только admin)

| Метод | URL | Описание |
|---|---|---|
| GET | `/api/users` | список всех пользователей |
| PATCH | `/api/users/:id/block` | заблокировать (себя заблокировать нельзя → 400) |
| PATCH | `/api/users/:id/unblock` | разблокировать |
| PATCH | `/api/users/:id/role` | назначить роль `{ "role": "manager" }` (свою роль менять нельзя) |

### Прочее

`GET /health` → `{ "status": "OK" }`

## Коды ошибок

Формат: `{ "error": "сообщение" }`

| Код | Когда |
|---|---|
| 400 | не хватает обязательных полей, ошибка валидации, блокировка самого себя |
| 401 | нет токена, токен неверный или истёк (`Access token expired`) |
| 403 | недостаточно прав, чужое объявление, пользователь заблокирован |
| 404 | запись не найдена (или объявление недоступно текущему пользователю) |
| 409 | email уже занят; недопустимый переход статуса (например, правка объявления на модерации) |
| 500 | внутренняя ошибка |

## Примеры (curl)

```bash
# вход
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"manager@example.com","password":"manager123"}'

# публичный каталог
curl "http://localhost:3000/api/ads?categoryId=1&q=iphone"

# создать объявление (менеджер)
curl -X POST http://localhost:3000/api/ads \
  -H "Authorization: Bearer $ACCESS" -H "Content-Type: application/json" \
  -d '{"title":"Ноутбук","price":50000,"categoryId":1}'

# отправить на модерацию
curl -X POST http://localhost:3000/api/ads/10/submit -H "Authorization: Bearer $ACCESS"

# отклонить (админ)
curl -X POST http://localhost:3000/api/ads/10/reject \
  -H "Authorization: Bearer $ADMIN" -H "Content-Type: application/json" \
  -d '{"reason":"Добавьте фото"}'

# обновить токены
curl -X POST http://localhost:3000/api/auth/refresh \
  -H "Content-Type: application/json" -d "{\"refreshToken\":\"$REFRESH\"}"
```

## Пример на fetch

```js
const API = 'http://localhost:3000/api';

const { accessToken, refreshToken, user } = await fetch(`${API}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'admin@example.com', password: 'admin123' }),
}).then((r) => r.json());

const users = await fetch(`${API}/users`, {
  headers: { Authorization: `Bearer ${accessToken}` },
}).then((r) => r.json());
```
