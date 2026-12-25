# 05. Состояние и эффекты: useState, useEffect, загрузка данных

[← 04. React Router](04-react-router.md) · [К README](../README.md) · Далее: [06. Формы](06-forms.md)

## Содержание

- [useState](#usestate)
- [useEffect](#useeffect)
- [Загрузка данных: индикатор и пустой список](#загрузка-данных-индикатор-и-пустой-список)
- [Загрузка одной записи по id из адреса](#загрузка-одной-записи-по-id-из-адреса)
- [Несколько запросов на одной странице](#несколько-запросов-на-одной-странице)
- [Обновление списка после изменения](#обновление-списка-после-изменения)
- [Списки и key](#списки-и-key)
- [Условный вывод](#условный-вывод)
- [Частые ошибки](#частые-ошибки)

## useState

Состояние — данные, которые компонент «помнит» между отрисовками. При изменении состояния React перерисовывает компонент.

```jsx
import { useState } from "react";

const [count, setCount] = useState(0);      // число
const [title, setTitle] = useState("");    // строка
const [posts, setPosts] = useState([]);    // массив
const [post, setPost] = useState(null);    // объекта ещё нет
```

- `useState(начальноеЗначение)` возвращает пару: текущее значение и функцию для его изменения.
- Менять состояние можно **только** через функцию-сеттер. Нельзя писать `posts.push(x)`: создайте новый массив.
- Обновление асинхронное: сразу после `setCount(count + 1)` в `count` ещё старое значение.
- Если новое значение зависит от старого, передайте функцию: `setCount((c) => c + 1)`.
- Начальное значение можно вычислить функцией: `useState(() => expensiveInit())`. Функция выполнится один раз.

Изменение массива и объекта без мутации:

```js
setPosts((list) => [...list, newPost]);                              // добавить
setPosts((list) => list.filter((p) => p.id !== id));                  // удалить
setPosts((list) => list.map((p) => (p.id === updated.id ? updated : p))); // заменить
setForm((f) => ({ ...f, title: "Новое название" }));                 // изменить поле объекта
```

## useEffect

Эффект — код, который выполняется **после** отрисовки компонента. Его используют для действий вне React: запросов к серверу, записи в `localStorage`, подписок.

```jsx
import { useEffect } from "react";

useEffect(() => {
  // код эффекта
}, [зависимости]);
```

| Зависимости | Когда выполняется эффект |
|---|---|
| не указаны | после каждой отрисовки (почти всегда ошибка) |
| `[]` | один раз, когда компонент появился на странице |
| `[id]` | когда компонент появился и каждый раз, когда изменился `id` |

Эффект может вернуть функцию очистки. Она выполняется перед следующим запуском эффекта и когда компонент исчезает со страницы.

## Загрузка данных: индикатор и пустой список

Пример: список книг.

```jsx
import { useEffect, useState } from "react";
import { getBooks } from "../api";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loader">Загрузка...</div>;
  if (books.length === 0) return <div className="empty">Книг пока нет</div>;

  return (
    <ul className="list">
      {books.map((book) => (
        <li key={book.id} className="card">{book.title}</li>
      ))}
    </ul>
  );
}
```

- Два состояния: данные и `loading`. Пока `loading` равно `true`, показывается индикатор.
- `.finally` выполняется и при успехе, и при ошибке, поэтому индикатор точно исчезнет.
- Пустой массив зависимостей `[]`: запрос выполняется один раз, когда страница открылась.
- Не пишите `async` прямо у функции внутри `useEffect`. Используйте `.then` или объявите `async`-функцию внутри и вызовите её:

```jsx
useEffect(() => {
  async function load() {
    const data = await getBooks();
    setBooks(data);
    setLoading(false);
  }
  load();
}, []);
```

- В режиме `StrictMode` при разработке эффект срабатывает дважды, и в Network видно два одинаковых запроса. Это нормально.

## Загрузка одной записи по id из адреса

```jsx
import { useParams } from "react-router";

export default function BookPage() {
  const { bookId } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getBook(bookId)
      .then(setBook)
      .finally(() => setLoading(false));
  }, [bookId]); // перезагрузить, если id в адресе изменился

  if (loading) return <div className="loader">Загрузка...</div>;

  return <h1>{book.title}</h1>;
}
```

Пока идёт загрузка, данных ещё нет (`book` равен `null`). Функции, которые читают `book.title`, объявляйте **после** `if (loading) return ...` или пишите `book?.title`. Иначе React Compiler из шаблона Vite может вызвать ошибку «Cannot read properties of null».

## Несколько запросов на одной странице

Если странице нужны два запроса (например, книги и авторы), их можно запустить вместе:

```jsx
useEffect(() => {
  Promise.all([getBooks(), getAuthors()])
    .then(([booksData, authorsData]) => {
      setBooks(booksData);
      setAuthors(authorsData);
    })
    .finally(() => setLoading(false));
}, []);
```

`Promise.all` ждёт все запросы и возвращает массив результатов в том же порядке.

## Обновление списка после изменения

После создания, изменения или удаления данные на экране должны совпадать с сервером. Два способа:

1. Перейти на страницу списка через `navigate`: список загрузится заново.
2. Обновить состояние на месте:
   - удаление: `setPosts((list) => list.filter((p) => p.id !== id))`;
   - изменение: `setPosts((list) => list.map((p) => (p.id === updated.id ? updated : p)))`;
   - или просто вызвать функцию загрузки списка ещё раз.

## Списки и key

```jsx
<ul className="list">
  {posts.map((post) => (
    <li key={post.id} className="card">
      {post.title}
    </li>
  ))}
</ul>
```

- `key` ставится на **внешний** элемент, который возвращает `map`.
- `key` должен быть уникальным и постоянным. Лучше всего `id` с сервера. Индекс массива подходит, только если список никогда не меняется.
- Без `key` в консоли будет предупреждение `Each child in a list should have a unique "key" prop`.

## Условный вывод

```jsx
{loading && <Loader />}
{!loading && posts.length === 0 && <div className="empty">Постов пока нет</div>}
{!loading && posts.length > 0 && <ul className="list">...</ul>}

{post.author ? <span>{post.author}</span> : <span>—</span>}
```

Осторожно с числами: `{posts.length && <List />}` при пустом списке выведет `0` на страницу. Пишите `posts.length > 0 && ...`.

## Частые ошибки

| Симптом | Причина |
|---|---|
| `Too many re-renders` | `setState` вызван прямо в теле компонента или в `onClick={setX(1)}` вместо `onClick={() => setX(1)}` |
| Бесконечные запросы в Network | у `useEffect` нет массива зависимостей или в зависимостях объект/массив, который создаётся заново |
| Список не обновился после удаления | состояние не изменили и не перезагрузили список |
| `Cannot read properties of null` | обращение к данным до окончания загрузки |
| `Cannot read properties of undefined (reading 'map')` | в состоянии не массив, например ответ сервера не преобразован через `res.json()` |
| Предупреждение про `key` | нет `key` у элементов списка |

---

[← 04. React Router](04-react-router.md) · [К README](../README.md) · Далее: [06. Формы](06-forms.md)

*Если есть интернет (необязательно): https://react.dev/reference/react/useState · https://react.dev/reference/react/useEffect · https://react.dev/learn/rendering-lists*
