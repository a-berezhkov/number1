# 03. Слой API: запросы к серверу через fetch и axios

[← 02. Vite и .env](02-vite-env.md) · [К README](../README.md) · Далее: [04. React Router](04-react-router.md)

## Содержание

- [03. Слой API: запросы к серверу через fetch и axios](#03-слой-api-запросы-к-серверу-через-fetch-и-axios)
  - [Содержание](#содержание)
  - [Что такое слой API и зачем он нужен](#что-такое-слой-api-и-зачем-он-нужен)
  - [HTTP-методы](#http-методы)
  - [fetch: основы](#fetch-основы)
  - [GET](#get)
  - [POST и PUT: запрос с телом](#post-и-put-запрос-с-телом)
  - [DELETE](#delete)
  - [Promise, then и async/await](#promise-then-и-asyncawait)
  - [Пример файла api.js](#пример-файла-apijs)
  - [Фильтр через query-параметр](#фильтр-через-query-параметр)
  - [То же через axios](#то-же-через-axios)
  - [Как проверить запросы](#как-проверить-запросы)
  - [Частые ошибки](#частые-ошибки)

## Что такое слой API и зачем он нужен

Слой API — это один файл (обычно `src/api.js`), в котором собраны **все** запросы к серверу. На каждый запрос из таблицы API — своя функция.

- Компоненты вызывают функции: `getPosts()`, `createPost(data)`, и не знают адрес сервера и детали `fetch`.
- Адрес сервера берётся в одном месте: `const API_URL = import.meta.env.VITE_API_URL;`.
- Если адрес или формат запроса поменяется, правится один файл.

## HTTP-методы

| Метод | Что делает | Тело запроса | Ответ сервера этой работы |
|---|---|---|---|
| `GET` | получить данные | нет | объект или массив |
| `POST` | создать новую запись | JSON новой записи | созданная запись, код `201` |
| `PUT` | заменить запись целиком | JSON со всеми полями | изменённая запись |
| `PATCH` | изменить часть полей записи | JSON с изменёнными полями | сервер этой работы PATCH не использует, для изменения — `PUT` |
| `DELETE` | удалить запись | нет | `{ message, id }` |

## fetch: основы

`fetch(url, options)` — встроенная в браузер функция для HTTP-запросов. Она возвращает **Promise**: результат придёт позже, когда сервер ответит.

`fetch` возвращает объект ответа `Response`, а не сами данные. Чтобы получить данные, нужно вызвать `res.json()` — он тоже возвращает Promise:

```js
fetch(url)
  .then((res) => res.json())
  .then((data) => console.log(data));
```

Полезные свойства ответа: `res.ok` (`true`, если код 200–299), `res.status` (код ответа). В этой работе проверять их не нужно.

## GET

Для `GET` второй аргумент не нужен:

```js
export function getPosts() {
  return fetch(`${API_URL}/posts`).then((res) => res.json());
}

export function getPost(id) {
  return fetch(`${API_URL}/posts/${id}`).then((res) => res.json());
}
```

## POST и PUT: запрос с телом

```js
export function createPost(post) {
  return fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  }).then((res) => res.json());
}

export function updatePost(id, post) {
  return fetch(`${API_URL}/posts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  }).then((res) => res.json());
}
```

- `method` — метод запроса. По умолчанию `GET`.
- `headers: { "Content-Type": "application/json" }` сообщает серверу, что в теле JSON. Без этого заголовка сервер не разберёт тело, и данные не сохранятся.
- `body` должен быть **строкой**, поэтому объект превращают в JSON через `JSON.stringify(post)`.
- При `PUT` передавайте все поля записи, а не только изменённые.

## DELETE

```js
export function deletePost(id) {
  return fetch(`${API_URL}/posts/${id}`, { method: "DELETE" }).then((res) => res.json());
}
```

## Promise, then и async/await

`Promise` — «обещание» будущего результата. Есть два способа дождаться его.

Через `.then`:

```js
getPosts().then((posts) => setPosts(posts));
```

Через `async/await` (только внутри `async`-функции):

```js
async function load() {
  const posts = await getPosts();
  setPosts(posts);
}
```

Оба способа равноценны. Функцию внутри `useEffect` нельзя объявлять `async` напрямую: см. [05. Состояние и эффекты](05-state-effects.md).

## Пример файла api.js

Пример для блога: посты и авторы. Повторяющийся код вынесен во вспомогательные функции.

```js
// src/api.js
const API_URL = import.meta.env.VITE_API_URL;

function getJson(url) {
  return fetch(url).then((res) => res.json());
}

function sendJson(url, method, data) {
  return fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((res) => res.json());
}

// Посты
export const getPosts = () => getJson(`${API_URL}/posts`);
export const getPost = (id) => getJson(`${API_URL}/posts/${id}`);
export const createPost = (data) => sendJson(`${API_URL}/posts`, "POST", data);
export const updatePost = (id, data) => sendJson(`${API_URL}/posts/${id}`, "PUT", data);
export const deletePost = (id) =>
  fetch(`${API_URL}/posts/${id}`, { method: "DELETE" }).then((res) => res.json());

// Авторы
export const getAuthors = () => getJson(`${API_URL}/authors`);
```

Использование в компоненте:

```jsx
import { getPosts, deletePost } from "../api";

getPosts().then((data) => setPosts(data));
deletePost(post.id).then(() => setPosts((list) => list.filter((p) => p.id !== post.id)));
```

## Фильтр через query-параметр

Часть адреса после `?` — query-параметры. Например, `/posts?authorId=3` — посты автора с `id = 3`:

```js
export const getPostsByAuthor = (authorId) => getJson(`${API_URL}/posts?authorId=${authorId}`);
```

## То же через axios

Axios — библиотека для запросов (`npm i axios`). Она сама ставит `Content-Type: application/json`, сама превращает объект в JSON и кладёт данные ответа в `res.data`.

```js
// src/api.js
import axios from "axios";

const http = axios.create({ baseURL: import.meta.env.VITE_API_URL });

export const getPosts = () => http.get("/posts").then((res) => res.data);
export const getPost = (id) => http.get(`/posts/${id}`).then((res) => res.data);
export const createPost = (data) => http.post("/posts", data).then((res) => res.data);
export const updatePost = (id, data) => http.put(`/posts/${id}`, data).then((res) => res.data);
export const deletePost = (id) => http.delete(`/posts/${id}`).then((res) => res.data);
```

Или с `async/await`:

```js
export async function getPosts() {
  const res = await http.get("/posts");
  return res.data;
}
```

Достаточно одного варианта: `fetch` или axios.

## Как проверить запросы

1. Откройте DevTools (F12) → вкладка **Network** (Сеть).
2. Выполните действие в приложении и найдите запрос в списке.
3. Посмотрите **Method**, **Status**, вкладку **Payload** (отправленное тело) и **Response** (ответ).
4. Чтобы увидеть индикатор загрузки, выберите в Network режим **Slow 3G**.

## Частые ошибки

| Симптом | Причина |
|---|---|
| POST/PUT проходит, но в записи пустые поля | нет заголовка `Content-Type: application/json` или объект передан в `body` без `JSON.stringify` |
| Вместо данных в состоянии `Response {…}` | забыли `.then((res) => res.json())` |
| Запрос уходит на `undefined/posts` | не читается `.env` (см. [02. Vite и .env](02-vite-env.md)) |
| `Failed to fetch` в консоли | сервер не запущен |
| `404` | опечатка в адресе или неверный `id` |
| В поле связи сохраняется строка, а не число | значение из `<select>` не переведено через `Number(...)` |

---

[← 02. Vite и .env](02-vite-env.md) · [К README](../README.md) · Далее: [04. React Router](04-react-router.md)

*Если есть интернет (необязательно): https://developer.mozilla.org/ru/docs/Web/API/Fetch_API/Using_Fetch · https://doka.guide/js/fetch/ · https://axios.rest/pages/getting-started/first-steps*
