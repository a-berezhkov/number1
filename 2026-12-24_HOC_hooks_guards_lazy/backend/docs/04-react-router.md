# 04. React Router: справочник

[← 03. Слой API](03-api-layer.md) · [К README](../README.md) · Далее: [05. Состояние и эффекты](05-state-effects.md)

React Router — библиотека маршрутизации для React. Она показывает нужную страницу в зависимости от адреса в браузере, без перезагрузки страницы.

Все примеры здесь про блог: посты (`/posts`) и авторы (`/authors`). Это не ваше задание: адреса, страницы и компоненты у вас другие (см. таблицу страниц в методичке). Примеры нужно понять и применить.

## Содержание

1. [Основные понятия](#1-основные-понятия)
2. [Какой пакет ставить: react-router или react-router-dom](#2-какой-пакет-ставить-react-router-или-react-router-dom)
3. [Два способа описать маршруты](#3-два-способа-описать-маршруты)
4. [Подключение: createBrowserRouter и RouterProvider](#4-подключение-createbrowserrouter-и-routerprovider)
5. [Вложенные маршруты, Layout и Outlet](#5-вложенные-маршруты-layout-и-outlet)
6. [Главная страница (index) и переход с /](#6-главная-страница-index-и-переход-с-)
7. [Ссылки: Link и NavLink](#7-ссылки-link-и-navlink)
8. [Параметры адреса: useParams](#8-параметры-адреса-useparams)
9. [Переход из кода: useNavigate](#9-переход-из-кода-usenavigate)
10. [Страница 404](#10-страница-404)
11. [Загрузка данных через loader (по желанию)](#11-загрузка-данных-через-loader-по-желанию)
12. [Шпаргалка по API](#12-шпаргалка-по-api)
13. [Частые ошибки](#13-частые-ошибки)

## 1. Основные понятия

| Понятие | Что это |
|---|---|
| Маршрут (route) | правило «такой адрес → такой компонент» |
| `path` | адрес маршрута, например `"posts"` или `"posts/:postId"` |
| Параметр (`:postId`) | часть адреса, которая меняется: в `/posts/7` параметр `postId = "7"` |
| Вложенный маршрут | маршрут внутри другого маршрута (`children`) |
| Layout (каркас) | общий компонент для нескольких страниц: шапка, меню, место для страницы |
| `Outlet` | место в layout, куда выводится текущая дочерняя страница |
| История | список посещённых адресов; кнопки «Назад» и «Вперёд» ходят по нему |

## 2. Какой пакет ставить: react-router или react-router-dom

```bash
npm i react-router
```

- Начиная с версии 7 всё для браузера находится в пакете **`react-router`**. Импорт: `import { ... } from "react-router"`.
- Пакет **`react-router-dom`** остался для совместимости со старыми проектами. Его последняя версия 7, и он просто повторяет экспорт `react-router`. Функции и компоненты называются одинаково.
- Если у вас уже стоит `react-router-dom`, работать можно: импортируйте из `"react-router-dom"`. Не смешивайте оба пакета в одном проекте.
- Во многих статьях и видео пишут `react-router-dom` и версию 6. Код из них почти всегда подходит.

## 3. Два способа описать маршруты

| | Data mode (используется в работе) | Declarative mode |
|---|---|---|
| Как описать | массив объектов в `createBrowserRouter([...])` | JSX: `<BrowserRouter><Routes><Route ... /></Routes></BrowserRouter>` |
| Как подключить | `<RouterProvider router={router} />` в `main.jsx` | `<BrowserRouter>` вокруг `<App />` |
| `loader`, `action` | есть | нет |

В методичке маршруты описываются через `createBrowserRouter` и `RouterProvider`. Вложенные маршруты, `Outlet`, `Link`, `useParams` и `useNavigate` работают одинаково в обоих режимах.

## 4. Подключение: createBrowserRouter и RouterProvider

Маршруты удобно держать в отдельном файле, например `src/router.jsx`.

```jsx
// src/router.jsx (пример блога)
import { createBrowserRouter } from "react-router";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";

export const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/about", element: <AboutPage /> },
]);
```

```jsx
// src/main.jsx
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { router } from "./router";

createRoot(document.getElementById("root")).render(<RouterProvider router={router} />);
```

- Роутер создаётся **один раз**, вне компонентов. Его не кладут в `useState`.
- Провайдеры, которые нужны всем страницам (например, контекст темы), оборачивают `<RouterProvider />` в `main.jsx`.
- `RouterProvider` можно импортировать и из `"react-router/dom"`, и из `"react-router"`.

Объект маршрута:

| Поле | Что задаёт |
|---|---|
| `path` | адрес маршрута |
| `element` | компонент, который показывается |
| `children` | массив дочерних маршрутов |
| `index: true` | маршрут по умолчанию для адреса родителя (без `path`) |
| `loader` | функция загрузки данных (по желанию) |

То же в декларативном режиме:

```jsx
import { BrowserRouter, Routes, Route } from "react-router";

<BrowserRouter>
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/about" element={<AboutPage />} />
  </Routes>
</BrowserRouter>
```

## 5. Вложенные маршруты, Layout и Outlet

Шапка и меню одинаковы на всех страницах. Их выносят в компонент-каркас (layout), а страницы делают дочерними маршрутами. На месте `<Outlet />` выводится текущая дочерняя страница.

```jsx
// router.jsx
export const router = createBrowserRouter([
  {
    path: "/",
    element: <BlogLayout />,          // каркас: шапка + <Outlet />
    children: [
      { path: "posts", element: <PostsPage /> },        // /posts
      { path: "posts/:postId", element: <PostPage /> }, // /posts/7
      { path: "authors", element: <AuthorsPage /> },    // /authors
    ],
  },
]);
```

```jsx
// BlogLayout.jsx
import { Outlet } from "react-router";

export default function BlogLayout() {
  return (
    <div>
      <header>Мой блог</header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
```

В декларативном режиме то же самое записывается так:

```jsx
<Routes>
  <Route path="/" element={<BlogLayout />}>
    <Route path="posts" element={<PostsPage />} />
    <Route path="authors" element={<AuthorsPage />} />
  </Route>
</Routes>
```

- Пути дочерних маршрутов пишутся **без** начального `/`: `"posts"`, а не `"/posts"`. Они складываются с путём родителя.
- Если на странице «пропала» шапка, проверьте, что маршрут лежит внутри `children`.
- В layout можно хранить то, что общее для всех страниц, например кнопку переключения темы.

## 6. Главная страница (index) и переход с /

`index`-маршрут показывается, когда адрес совпадает с адресом родителя. Если на главной ничего нет и нужно сразу открыть другой раздел, используют `<Navigate>`:

```jsx
import { Navigate } from "react-router";

children: [
  { index: true, element: <Navigate to="/posts" replace /> }, // "/" → "/posts"
  { path: "posts", element: <PostsPage /> },
]
```

- `replace` заменяет запись в истории: кнопка «Назад» не вернёт на `/` и не зациклит переход.
- `<Navigate>` — компонент, который при отрисовке переходит по адресу. Для перехода из обработчика событий используйте `useNavigate` (раздел 9).

## 7. Ссылки: Link и NavLink

```jsx
import { Link, NavLink } from "react-router";

<Link to="/posts/new">Написать пост</Link>
<Link to={`/posts/${post.id}`}>{post.title}</Link>

<nav>
  <NavLink to="/posts">Посты</NavLink>
  <NavLink to="/authors">Авторы</NavLink>
</nav>
```

- `Link` меняет страницу без перезагрузки. Обычный `<a href>` перезагружает всё приложение, и состояние теряется.
- `NavLink` — это `Link`, который сам ставит класс `active`, когда его адрес открыт. Удобно для меню.
- `NavLink` считает активными и вложенные адреса: `/posts/7` тоже подсветит пункт `/posts`. Если нужно совпадение только с точным адресом, добавьте `end`: `<NavLink to="/" end>`.
- Ссылку можно оформить как кнопку: `<Link to="/posts/new" className="btn">`.

## 8. Параметры адреса: useParams

Часть пути с двоеточием (`:postId`) — параметр. Его значение читают хуком `useParams`.

```jsx
// маршрут: { path: "posts/:postId", element: <PostPage /> }
import { useParams } from "react-router";

export default function PostPage() {
  const { postId } = useParams(); // для /posts/7 → "7" (строка!)
  // ...загрузить пост по postId (см. 05-state-effects.md)
}
```

- Имя в объекте совпадает с именем в пути: для `:postId` пишут `const { postId } = useParams()`.
- Параметр всегда **строка**. Для сравнения с числовым `id` с сервера переведите его: `Number(postId)`. Для запроса к серверу это не обязательно: в адрес можно подставить и строку.
- Если страница загружает данные по параметру, укажите его в зависимостях `useEffect`: `[postId]`.
- Параметров может быть несколько, и они могут стоять в середине пути: `"posts/:postId/edit"`.
- Параметры после `?` (например, `?authorId=3`) читают хуком `useSearchParams`.

## 9. Переход из кода: useNavigate

После сохранения формы или удаления часто нужно перейти на другую страницу.

```jsx
import { useNavigate } from "react-router";

export default function NewPostPage() {
  const navigate = useNavigate();

  function handleSave(data) {
    createPost(data).then(() => navigate("/posts")); // переход после ответа сервера
  }

  // кнопка «Отмена»
  // <button type="button" onClick={() => navigate(-1)}>Отмена</button>
}
```

- `navigate("/posts")` — перейти по адресу; `navigate(-1)` — назад по истории; `navigate("/posts", { replace: true })` — перейти, заменив текущую запись в истории.
- Переходите **после** ответа сервера (внутри `.then` или после `await`). Иначе список может загрузиться раньше, чем сохранятся данные.
- `useNavigate` вызывается в теле компонента, а `navigate(...)` — в обработчике событий. Для перехода прямо при отрисовке используйте `<Navigate to="..." />`.

## 10. Страница 404

Маршрут с `path: "*"` срабатывает, если не подошёл ни один другой. Если положить его в `children` каркаса, страница 404 будет внутри общей шапки.

```jsx
children: [
  { path: "posts", element: <PostsPage /> },
  { path: "*", element: <NotFoundPage /> }, // любой неизвестный адрес
]
```

На странице 404 полезна ссылка на главную: `<Link to="/">На главную</Link>`.

## 11. Загрузка данных через loader (по желанию)

В Data mode у маршрута может быть функция `loader`: роутер вызывает её до показа страницы, а страница получает результат хуком `useLoaderData`.

```jsx
// router.jsx
{ path: "posts/:postId", element: <PostPage />, loader: ({ params }) => getPost(params.postId) }

// PostPage.jsx
import { useLoaderData } from "react-router";
const post = useLoaderData();
```

- Это **необязательно**. В работе достаточно `useState` + `useEffect` ([05. Состояние и эффекты](05-state-effects.md)).
- Критерий «Loader» в листе оценки — это индикатор загрузки `.loader`, а не функция `loader` роутера.
- Если используете `loader`, индикатор показывают через `useNavigation`: `const navigation = useNavigation();` и `navigation.state === "loading"`.

## 12. Шпаргалка по API

| Что | Для чего | Пример |
|---|---|---|
| `createBrowserRouter(routes)` | создать роутер из массива маршрутов | `createBrowserRouter([{ path: "/", element: <Layout /> }])` |
| `<RouterProvider router={router} />` | подключить роутер в `main.jsx` | — |
| `<BrowserRouter>`, `<Routes>`, `<Route>` | декларативный способ описать маршруты | раздел 3 |
| `<Outlet />` | место для дочерней страницы в layout | `<main><Outlet /></main>` |
| `<Link to="...">` | ссылка без перезагрузки | `<Link to="/posts">Посты</Link>` |
| `<NavLink to="...">` | ссылка с классом `active` | `<NavLink to="/posts">Посты</NavLink>` |
| `<Navigate to="..." replace />` | переход при отрисовке | index-маршрут |
| `useParams()` | параметры из адреса | `const { postId } = useParams()` |
| `useNavigate()` | переход из кода | `navigate("/posts")` |
| `useSearchParams()` | параметры после `?` | `?authorId=3` |
| `useLoaderData()` | данные из `loader` маршрута | по желанию |

## 13. Частые ошибки

| Симптом | Причина |
|---|---|
| `useNavigate() may be used only in the context of a <Router>` | компонент отрисован вне `RouterProvider` / `BrowserRouter` |
| На странице нет шапки | маршрут не внутри `children` каркаса или в каркасе нет `<Outlet />` |
| Ссылка перезагружает страницу, сбрасывается состояние | вместо `Link` написан `<a href>` |
| `useParams` вернул `undefined` | имя в пути (`:postId`) и в коде (`const { id }`) не совпадает |
| Сравнение `post.id === postId` всегда `false` | параметр — строка, `id` — число |
| Открывается 404 вместо страницы | опечатка в `path` или лишний `/` в начале пути дочернего маршрута |
| Пустая страница на `/` | нет `index`-маршрута |
| `<RouterProvider>` ничего не показывает | в `RouterProvider` не передан `router` |

---

[← 03. Слой API](03-api-layer.md) · [К README](../README.md) · Далее: [05. Состояние и эффекты](05-state-effects.md)

*Если есть интернет (необязательно): https://reactrouter.com/ · https://reactrouter.com/start/data/installation · https://reactrouter.com/start/data/routing · https://reactrouter.com/start/data/navigating*
