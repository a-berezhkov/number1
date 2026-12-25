# 06. Формы: поля, select, проверка, одна форма для создания и редактирования, confirm

[← 05. Состояние и эффекты](05-state-effects.md) · [К README](../README.md) · Далее: [07. Context и тема](07-context-theme.md)

## Содержание

- [Управляемые поля](#управляемые-поля)
- [Отправка формы](#отправка-формы)
- [select из массива с сервера](#select-из-массива-с-сервера)
- [Проверка: пустые поля и пробелы](#проверка-пустые-поля-и-пробелы)
- [Одна форма для создания и редактирования](#одна-форма-для-создания-и-редактирования)
- [Подтверждение удаления: window.confirm](#подтверждение-удаления-windowconfirm)
- [Частые ошибки](#частые-ошибки)

## Управляемые поля

В управляемом поле значение хранится в состоянии React: `value` берётся из состояния, `onChange` обновляет состояние.

```jsx
const [title, setTitle] = useState("");

<label className="label" htmlFor="title">Название</label>
<input
  id="title"
  className="input"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>
```

Многострочное поле:

```jsx
<textarea className="textarea" value={text} onChange={(e) => setText(e.target.value)} />
```

- `e.target.value` — текущий текст поля, всегда строка.
- Если у `value` задано значение, а `onChange` нет, поле нельзя будет редактировать, а в консоли появится предупреждение.
- Если `value={undefined}`, React предупредит о переходе от неуправляемого поля к управляемому. Начальное значение должно быть строкой: `""`.

## Отправка формы

```jsx
function handleSubmit(e) {
  e.preventDefault(); // не перезагружать страницу
  // проверка и отправка
}

<form className="form" onSubmit={handleSubmit} noValidate>
  ...
  <button type="submit" className="btn btn--primary">Сохранить</button>
  <button type="button" className="btn" onClick={onCancel}>Отмена</button>
</form>
```

- `onSubmit` срабатывает при нажатии кнопки `type="submit"` и при Enter в поле.
- Кнопке «Отмена» нужен `type="button"`, иначе она отправит форму.
- `e.preventDefault()` обязателен: без него браузер перезагрузит страницу и данные формы пропадут.
- `noValidate` отключает встроенную проверку браузера, чтобы показывать свои сообщения об ошибках.

## select из массива с сервера

Пример: у книги есть автор, автор выбирается из списка.

```jsx
const [authorId, setAuthorId] = useState("");

<select className="select" value={authorId} onChange={(e) => setAuthorId(e.target.value)}>
  <option value="">— выберите автора —</option>
  {authors.map((author) => (
    <option key={author.id} value={author.id}>
      {author.fullName}
    </option>
  ))}
</select>
```

- Значение `<select>` всегда **строка**. Перед отправкой на сервер переведите его в число: `Number(authorId)`.
- Пустой вариант с `value=""` нужен для проверки: если выбран он, значит, автор не выбран.
- Если форма открыта для редактирования, начальное значение берётся из объекта: `String(book.authorId)`.
- Для списка, который не приходит с сервера, используется обычный массив: `["новинка", "в продаже"].map(...)`.
- Найти автора по `id` в массиве: `authors.find((a) => a.id === book.authorId)?.fullName`.
- Список для `<select>` тоже загружается с сервера, поэтому пока он грузится, на странице нужен индикатор загрузки.

## Проверка: пустые поля и пробелы

Пример: форма категории товаров с одним обязательным полем.

```jsx
const [name, setName] = useState("");
const [error, setError] = useState("");

function handleSubmit(e) {
  e.preventDefault();
  if (name.trim() === "") {
    setError("Введите название категории");
    return; // запрос не отправляется
  }
  setError("");
  // ...отправка на сервер
}

<form onSubmit={handleSubmit} noValidate>
  <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
  {error && <span className="field-error">{error}</span>}
  <button className="btn btn--primary">Сохранить</button>
</form>
```

- `trim()` убирает пробелы по краям, поэтому строка из одних пробелов тоже считается пустой.
- Если полей несколько, удобно хранить ошибки в одном объекте:

```jsx
function handleSubmit(e) {
  e.preventDefault();
  const newErrors = {};
  if (title.trim() === "") newErrors.title = "Введите название";
  if (authorId === "") newErrors.authorId = "Выберите автора";
  setErrors(newErrors);
  if (Object.keys(newErrors).length > 0) return; // есть ошибки: не отправляем

  onSubmit({ title: title.trim(), authorId: Number(authorId) });
}
```

- Ошибка выводится под своим полем: `{errors.title && <span className="field-error">{errors.title}</span>}`.
- Перед отправкой строки полезно обрезать пробелы по краям: `title.trim()`.
- Проверить: отправьте пустую форму и форму из пробелов и посмотрите вкладку Network — запроса быть не должно.

## Одна форма для создания и редактирования

Чтобы не писать одну и ту же форму дважды, сделайте один компонент формы. Он получает:

- начальные значения (`initialBook`) — пустые для создания, данные записи для редактирования;
- функцию `onSubmit` — что делать с данными: создать или изменить;
- функцию `onCancel` — что делать при отмене.

```jsx
// BookForm.jsx
const EMPTY_BOOK = { title: "", authorId: "" };

export default function BookForm({ initialBook = EMPTY_BOOK, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialBook.title);
  const [authorId, setAuthorId] = useState(String(initialBook.authorId));
  // ...проверка и разметка формы

  // в handleSubmit после проверки:
  // onSubmit({ title: title.trim(), authorId: Number(authorId) });
}
```

Страница создания:

```jsx
function handleCreate(data) {
  createBook(data).then(() => navigate("/books"));
}

<h1 className="page-title">Новая книга</h1>
<BookForm onSubmit={handleCreate} onCancel={() => navigate("/books")} />
```

Страница редактирования (сначала загрузить книгу по `id` из адреса):

```jsx
function handleUpdate(data) {
  updateBook(book.id, data).then(() => navigate("/books"));
}

<BookForm initialBook={book} onSubmit={handleUpdate} onCancel={() => navigate("/books")} />
```

Важно: `useState(initialBook.title)` берёт начальное значение только при первом появлении формы. Поэтому форму редактирования выводите **после** загрузки книги, когда `book` уже не `null`:

```jsx
if (loading) return <div className="loader">Загрузка...</div>;
return <BookForm initialBook={book} onSubmit={handleUpdate} onCancel={...} />;
```

## Подтверждение удаления: window.confirm

`window.confirm("текст")` показывает окно с кнопками «ОК» и «Отмена» и возвращает `true` или `false`.

```js
function handleDelete(category) {
  if (!window.confirm(`Удалить категорию «${category.name}»?`)) return;
  // пользователь нажал «ОК»: удаляем
  deleteCategory(category.id).then(() =>
    setCategories((list) => list.filter((c) => c.id !== category.id))
  );
}
// «Отмена»: confirm вернул false, функция завершается, ничего не удаляется
```

После удаления уберите элемент из состояния или загрузите список заново (или перейдите на список). Если удаление записи удаляет и связанные с ней записи, скажите об этом в тексте подтверждения.

## Частые ошибки

| Симптом | Причина |
|---|---|
| При отправке страница перезагружается | нет `e.preventDefault()` в `handleSubmit` |
| «Отмена» отправляет форму | у кнопки нет `type="button"` |
| Поле не редактируется | `value` задан, а `onChange` нет |
| Предупреждение про controlled/uncontrolled | в `value` попало `undefined` или `null` |
| Форма из пробелов отправляется | проверка без `trim()` |
| В связи сохраняется строка `"3"` | значение `<select>` не переведено через `Number(...)` |
| Форма редактирования пустая | форма отрисована до загрузки данных |
| Удаление происходит без вопроса | `confirm` не вызван или его результат не проверен |

---

[← 05. Состояние и эффекты](05-state-effects.md) · [К README](../README.md) · Далее: [07. Context и тема](07-context-theme.md)

*Если есть интернет (необязательно): https://react.dev/reference/react-dom/components/input · https://react.dev/reference/react-dom/components/select · https://developer.mozilla.org/ru/docs/Web/API/Window/confirm*
