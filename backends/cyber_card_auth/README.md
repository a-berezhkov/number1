# Cyber — REST API интернет-магазина электроники (с ролями)

Backend для задания «Вариант 2 — cyber / электроника»: каталог товаров, регистрация и авторизация, корзина, роли (пользователь / менеджер / администратор), модерация карточек товаров и блокировка пользователей.

Стек: **Express + Sequelize + SQLite**, авторизация по **JWT** (access + refresh). CORS открыт для всех источников.

- При первом запуске (если нет пользователей) БД заполняется seed-данными.
- Файл БД `database.db` создаётся рядом с `server.js` и игнорируется git. Чтобы сбросить данные — остановите сервер и удалите его.

## Структура

```
cyber_card_auth/
├── server.js            # точка входа, middleware, роуты, seeds
├── config.js            # секреты и сроки жизни JWT
├── database.js          # подключение Sequelize (SQLite)
├── models/index.js      # User, Product, CartItem и связи
├── middleware/auth.js   # authenticate, optionalAuth, requireRole
├── routes/              # auth, products, cart, users
└── seeds/data.js        # стартовые данные
```

## Установка и запуск

```bash
npm install
npm start        # или npm run dev (nodemon)
```

Сервер: `http://localhost:3000` (порт: `PORT=4000 npm start`).
Секреты: `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` (по умолчанию dev-значения). Базовый URL API на frontend выносите в конфигурацию: `http://localhost:3000/api`.

## Тестовые аккаунты (seeds)

| Роль | Email | Пароль | Примечание |
|---|---|---|---|
| admin | `admin@example.com` | `admin123` | |
| manager | `manager@example.com` | `manager123` | автор большинства товаров |
| manager | `manager2@example.com` | `manager123` | |
| user | `user@example.com` | `user123` | в корзине уже 2 позиции |
| user | `blocked@example.com` | `user123` | заблокирован |

Seed товаров (11): 7 опубликованных (Phones, Computers, Headphones, Smart Watches), 2 на модерации, 1 отклонённый (с причиной), 1 черновик.

## Роли и права

| Роль | Возможности |
|---|---|
| `user` | каталог опубликованных товаров, корзина. Не имеет доступа к разделам менеджера и администратора |
| `manager` | создаёт и редактирует **свои** карточки, отправляет на модерацию, отслеживает статус. Сам публиковать не может. Также пользуется корзиной |
| `admin` | одобряет/отклоняет карточки, раздел «Пользователи» (блокировка, разблокировка, смена роли). Также пользуется корзиной |

При регистрации роль **всегда `user`** (поле `role` в запросе игнорируется). Менеджеров назначает администратор: `PATCH /api/users/:id/role`.

## Авторизация (JWT)

| Токен | Срок | Назначение |
|---|---|---|
| `accessToken` | **1 час** | заголовок `Authorization: Bearer <accessToken>` |
| `refreshToken` | **7 дней** | обмен на новую пару токенов через `POST /api/auth/refresh` |

- Пользователь загружается из БД при каждом запросе, поэтому **блокировка и смена роли действуют сразу**.
- Заблокированный пользователь получает `403 Account is blocked` при входе, обновлении токена и любом защищённом запросе.
- Refresh-токен stateless: выход = удаление токенов на клиенте.
- Роль на frontend берите из ответа `login` / `GET /api/auth/me`, а не определяйте по localStorage.
- Схема на клиенте: на `401 Access token expired` вызвать `/api/auth/refresh`, сохранить новые токены и повторить запрос; если refresh вернул 401 — перенаправить на вход.

## Модели

**User:** `id`, `name`, `email` (уникальный), `role` (`user|manager|admin`), `isBlocked`, `createdAt`, `updatedAt`. Хеш пароля не возвращается.

**Product:** `id`, `title`, `description`, `price`, `oldPrice` (старая цена для скидки), `brand`, `category`, `imageUrl`, `stock` (остаток), `status`, `rejectionReason`, `authorId`, `author` (`id`, `name`), `createdAt`, `updatedAt`.

**CartItem:** `id`, `quantity`, `productId`, `product` (полная карточка).

### Статусы товара

| Статус | Значение |
|---|---|
| `draft` | черновик менеджера |
| `pending` | на модерации у администратора |
| `rejected` | отклонён (причина в `rejectionReason`), менеджер может исправить и отправить повторно |
| `published` | одобрен, виден в каталоге |

Переходы: `draft → pending` · `rejected → pending` · `pending → published` · `pending → rejected`.
Редактировать и удалять менеджер может только `draft` и `rejected`. В публичном каталоге и в корзине — только `published`.

## API

«Доступ»: **публично** — без токена; иначе нужен токен и указанная роль.

### Auth — `/api/auth`

| Метод | URL | Доступ | Описание |
|---|---|---|---|
| POST | `/api/auth/register` | публично | `name`, `email`, `password` (≥ 6 символов) → `201 { user, accessToken, refreshToken }`; email занят → 409 |
| POST | `/api/auth/login` | публично | `{ email, password }` → `{ user, accessToken, refreshToken }` |
| POST | `/api/auth/refresh` | публично | `{ refreshToken }` → `{ accessToken, refreshToken }` |
| GET | `/api/auth/me` | любая роль | текущий пользователь |

### Товары — `/api/products`

| Метод | URL | Доступ | Описание |
|---|---|---|---|
| GET | `/api/products` | публично | **только опубликованные**. Фильтры: `category`, `brand`, `q` (поиск по названию), `minPrice`, `maxPrice` |
| GET | `/api/products/:id` | публично / автор / admin | опубликованный — всем; остальные статусы — автору и админу, иначе 404 |
| GET | `/api/products/my` | manager | свои карточки всех статусов (`?status=`) |
| POST | `/api/products` | manager | создать (`title`, `price` обязательны). Всегда `draft` |
| PUT | `/api/products/:id` | manager (автор) | изменить `draft`/`rejected`, иначе 409 |
| POST | `/api/products/:id/submit` | manager (автор) | отправить на модерацию (`draft`/`rejected` → `pending`) |
| DELETE | `/api/products/:id` | manager (свои `draft`/`rejected`), admin (любые) | удалить |
| GET | `/api/products/moderation` | admin | очередь модерации, по умолчанию `status=pending` |
| POST | `/api/products/:id/approve` | admin | одобрить и опубликовать (только из `pending`) |
| POST | `/api/products/:id/reject` | admin | отклонить, тело `{ "reason": "..." }` (только из `pending`) |

Тело создания/изменения:

```json
{
  "title": "Apple iPhone 14 Pro 128GB",
  "description": "Смартфон с дисплеем 6.1\"",
  "price": 89900,
  "oldPrice": 99900,
  "brand": "Apple",
  "category": "Phones",
  "imageUrl": "https://example.com/phone.jpg",
  "stock": 15
}
```

### Корзина — `/api/cart` (любой авторизованный пользователь)

Корзина привязана к пользователю. Все ответы имеют одинаковый вид:

```json
{
  "items": [ { "id": 1, "quantity": 2, "productId": 5, "product": { "id": 5, "title": "...", "price": "29900.00" } } ],
  "totalQuantity": 3,
  "totalPrice": 75700
}
```

| Метод | URL | Описание |
|---|---|---|
| GET | `/api/cart` | получить корзину |
| POST | `/api/cart` | добавить `{ "productId": 5, "quantity": 1 }` (quantity по умолчанию 1; если товар уже есть — количество увеличивается) → 201 |
| PUT | `/api/cart/:productId` | установить количество `{ "quantity": 3 }` |
| DELETE | `/api/cart/:productId` | убрать товар |
| DELETE | `/api/cart` | очистить корзину |

Проверки: товар должен быть `published` (иначе 404); `quantity` — целое ≥ 1 (иначе 400); количество не больше `stock` (иначе 409).

### Пользователи — `/api/users` (только admin)

| Метод | URL | Описание |
|---|---|---|
| GET | `/api/users` | все пользователи (без пагинации) |
| PATCH | `/api/users/:id/block` | заблокировать (себя нельзя → 400) |
| PATCH | `/api/users/:id/unblock` | разблокировать |
| PATCH | `/api/users/:id/role` | назначить роль `{ "role": "manager" }` (свою роль менять нельзя) |

### Прочее

`GET /health` → `{ "status": "OK" }`

## Коды ошибок

Формат: `{ "error": "сообщение" }`

| Код | Когда |
|---|---|
| 400 | не хватает полей, ошибка валидации, блокировка самого себя |
| 401 | нет токена, токен неверный/истёк (`Access token expired`) |
| 403 | недостаточно прав, чужая карточка, пользователь заблокирован |
| 404 | запись не найдена или недоступна |
| 409 | email занят; недопустимый переход статуса; не хватает остатка |
| 500 | внутренняя ошибка |

## Примеры (curl)

```bash
# вход
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"manager@example.com","password":"manager123"}'

# каталог с фильтром
curl "http://localhost:3000/api/products?category=Phones&maxPrice=80000"

# создать карточку и отправить на модерацию (менеджер)
curl -X POST http://localhost:3000/api/products \
  -H "Authorization: Bearer $ACCESS" -H "Content-Type: application/json" \
  -d '{"title":"Ноутбук","price":50000,"stock":5,"category":"Computers"}'
curl -X POST http://localhost:3000/api/products/12/submit -H "Authorization: Bearer $ACCESS"

# одобрить (админ)
curl -X POST http://localhost:3000/api/products/12/approve -H "Authorization: Bearer $ADMIN"

# добавить в корзину
curl -X POST http://localhost:3000/api/cart \
  -H "Authorization: Bearer $ACCESS" -H "Content-Type: application/json" \
  -d '{"productId":1,"quantity":2}'
```

## Пример на fetch

```js
const API = 'http://localhost:3000/api';

const { accessToken, user } = await fetch(`${API}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'user@example.com', password: 'user123' }),
}).then((r) => r.json());

const cart = await fetch(`${API}/cart`, {
  headers: { Authorization: `Bearer ${accessToken}` },
}).then((r) => r.json());
```
