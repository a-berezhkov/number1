# State (Состояние) в React

## Что такое State?

**State (состояние)** — это объект, который хранит данные, которые могут изменяться со временем и влиять на отображение компонента. 

### Характеристики State:
- Может изменяться во время жизненного цикла компонента
- Влияет на отображение компонента (UI)
- Это внутренние данные компонента
- Обновление state вызывает перерендеринг компонента

---

## Различие между Props и State

| Характеристика | Props | State |
|---|---|---|
| Откуда приходит | От родителя | Создается внутри компонента |
| Можно менять | Нет (read-only) | Да (используя setState) |
| Для чего | Передача данных в компонент | Хранение изменяемых данных |
| Вызывает перерендер | При изменении в родителе | При изменении через setState |

---

## State в функциональных компонентах (useState Hook)

### Базовый синтаксис

```jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  //    ^^^^   ^^^^^^^^
  //  значение  функция для обновления
  
  return (
    <div>
      <p>Счетчик: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Увеличить
      </button>
    </div>
  );
}
```

---

## Правильное обновление State

### Способ 1: Прямое присваивание нового значения (ПРАВИЛЬНО)

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1); // Правильно
  };

  return (
    <div>
      <p>Счетчик: {count}</p>
      <button onClick={increment}>+1</button>
    </div>
  );
}
```

### Способ 2: Использование предыдущего значения - РЕКОМЕНДУЕТСЯ

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prevCount => prevCount + 1); // Лучший вариант
  };

  return (
    <div>
      <p>Счетчик: {count}</p>
      <button onClick={increment}>+1</button>
    </div>
  );
}
```

**Почему это лучше?**
- Гарантирует использование актуального значения
- Безопаснее при множественных обновлениях
- Работает корректно при асинхронных операциях

---

## Неправильное обновление State

### Способ 1: Прямое изменение переменной (НЕПРАВИЛЬНО)

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    count = count + 1; // НЕПРАВИЛЬНО!
    // State не обновится, компонент не перерендерится
  };

  return <p>Счетчик: {count}</p>;
}
```

### Способ 2: Изменение объекта напрямую (НЕПРАВИЛЬНО)

```jsx
function UserProfile() {
  const [user, setUser] = useState({ name: 'Иван', age: 25 });

  const updateName = () => {
    user.name = 'Мария'; // НЕПРАВИЛЬНО!
    setUser(user);
    // React не заметит изменения, т.к. объект не изменился
  };

  return <p>{user.name}</p>;
}
```

---

## Множественное State в одном компоненте

```jsx
function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [country, setCountry] = useState('');

  return (
    <form>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Имя"
      />
      <input 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input 
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Возраст"
      />
      <select 
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      >
        <option>Выбрать страну</option>
        <option>Россия</option>
        <option>Украина</option>
      </select>
    </form>
  );
}
```

---

## State с объектами (важно!)

### НЕПРАВИЛЬНО - Изменение объекта

```jsx
function UserProfile() {
  const [user, setUser] = useState({ name: 'Иван', age: 25 });

  const updateAge = () => {
    user.age = 30; // Изменяем объект напрямую
    setUser(user); // React этого не заметит
  };

  return <p>{user.age}</p>;
}
```

### ПРАВИЛЬНО - Создание новой копии объекта

```jsx
function UserProfile() {
  const [user, setUser] = useState({ name: 'Иван', age: 25 });

  // Способ 1: Spread оператор (рекомендуется)
  const updateAge = () => {
    setUser({ ...user, age: 30 }); // Создаем новый объект
  };

  // Способ 2: Object.assign()
  const updateName = () => {
    setUser(Object.assign({}, user, { name: 'Мария' }));
  };

  return (
    <div>
      <p>{user.name}, {user.age}</p>
      <button onClick={updateAge}>Увеличить возраст</button>
    </div>
  );
}
```

---

## State с массивами (важно!)

### НЕПРАВИЛЬНО - Изменение массива

```jsx
function TodoList() {
  const [todos, setTodos] = useState(['Купить хлеб', 'Написать письмо']);

  const addTodo = () => {
    todos.push('Новая задача'); // Изменяем массив напрямую
    setTodos(todos); // React этого не заметит
  };

  return <ul>{todos.map(t => <li>{t}</li>)}</ul>;
}
```

### ПРАВИЛЬНО - Создание нового массива

```jsx
function TodoList() {
  const [todos, setTodos] = useState(['Купить хлеб', 'Написать письмо']);

  // Способ 1: Spread оператор (рекомендуется)
  const addTodo = () => {
    setTodos([...todos, 'Новая задача']);
  };

  // Способ 2: concat()
  const addTodoAlt = () => {
    setTodos(todos.concat('Новая задача'));
  };

  // Способ 3: slice() + push()
  const addTodoAlt2 = () => {
    setTodos([...todos.slice(), 'Новая задача']);
  };

  // Удаление элемента
  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  // Обновление элемента
  const updateTodo = (index, newValue) => {
    setTodos(todos.map((todo, i) => i === index ? newValue : todo));
  };

  return (
    <div>
      <ul>
        {todos.map((t, i) => (
          <li key={i}>
            {t}
            <button onClick={() => removeTodo(i)}>Удалить</button>
          </li>
        ))}
      </ul>
      <button onClick={addTodo}>Добавить задачу</button>
    </div>
  );
}
```

---

## Почему State нельзя изменять напрямую?

React использует сравнение объектов для определения изменений:

```jsx
// React проверяет: prevState === newState
// Если true → нет перерендеринга
// Если false → перерендер

const user = { name: 'Иван' };
user.name = 'Мария'; // Объект остался тем же (ссылка не изменилась)
setUser(user); // React: "Это же самый объект, изменений нет" → нет перерендера

// Правильно:
setUser({ ...user, name: 'Мария' }); // Новый объект → React видит изменения
```

---

## Практический пример: Форма с State

```jsx
function UserForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Отправлено:', formData);
    setSubmitted(true);
    
    // Очистить форму
    setFormData({ name: '', email: '', message: '' });
  };

  if (submitted) {
    return <p style={{ color: 'green' }}>Спасибо! Ваше сообщение отправлено.</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Имя:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      
      <div>
        <label>Сообщение:</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
        />
      </div>
      
      <button type="submit">Отправить</button>
    </form>
  );
}
```

---

## Правила работы с State

### ДЕЛАЙ:
1. Используй `setState` для обновления state
2. Создавай новые объекты/массивы при обновлении
3. Используй callback функцию (prevState) при зависимости от старого значения
4. Разбивай сложный state на несколько useState
5. Используй React DevTools для отладки state

### НЕ ДЕЛАЙ:
1. Не изменяй state напрямую (count = 5)
2. Не мутируй объекты/массивы в state
3. Не присваивай state напрямую без setState
4. Не используй state для данных, которые не влияют на рендеринг
5. Не вызывай setState в бесконечном цикле

---

## Итоговая таблица методов обновления

| Операция | Код | Результат |
|----------|-----|-----------|
| Число: увеличить | `setCount(count + 1)` | Новое значение |
| Число: использовать prevCount | `setCount(prev => prev + 1)` | Лучший вариант |
| Объект: обновить поле | `setUser({ ...user, name: 'Иван' })` | Новый объект |
| Массив: добавить | `setTodos([...todos, newItem])` | Новый массив |
| Массив: удалить | `setTodos(todos.filter((_, i) => i !== index))` | Новый массив |
| Массив: обновить | `setTodos(todos.map((t, i) => i === idx ? newVal : t))` | Новый массив |

---

## Выводы

**State — это сердце React компонентов!**

- State хранит изменяемые данные компонента
- Всегда обновляй state через `setState` функцию
- Никогда не изменяй state напрямую
- Создавай новые объекты/массивы при обновлении
- Используй callback функцию (prevState) когда это необходимо

**При соблюдении этих правил твои компоненты будут работать корректно и предсказуемо!**
