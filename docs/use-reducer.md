# useReducer Hook в React

## Что такое useReducer?

**useReducer** — это хук React для управления сложным состоянием компонента. Он похож на useState, но более мощный и подходит для состояния с множеством подзначений или когда следующее состояние зависит от предыдущего.

### Когда использовать useReducer?

Используй useReducer вместо useState когда:
- State имеет несколько свойств
- Логика обновления состояния сложная
- Нужно управлять несколькими related значениями
- Часто обновляется состояние разными способами

### Сравнение useState и useReducer

| Аспект | useState | useReducer |
|--------|----------|-----------|
| Простота | Просто для простого state | Больше кода для простого state |
| Сложность | Может стать запутанным | Лучше для сложного state |
| Логика обновлений | В компоненте | В отдельной функции |
| Количество операций | Несколько | Много разных операций |

---

## Базовый синтаксис

```javascript
const [state, dispatch] = useReducer(reducer, initialState);
//  │       │             │        │              │
//  │       │             │        │              └── Начальное состояние
//  │       │             │        └───────────── Функция-редюсер
//  │       │             └────────────────── Хук
//  │       └───────────────────────────── Функция для действий
//  └──────────────────────────────────── Текущее состояние
```

### Компоненты useReducer

#### 1. Reducer функция

Функция, которая принимает state и action, возвращает новый state:

```javascript
function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'RESET':
      return { count: 0 };
    default:
      return state;
  }
}
```

#### 2. Initial State (начальное состояние)

Объект со всеми значениями:

```javascript
const initialState = {
  count: 0,
  error: null,
  loading: false
};
```

#### 3. Dispatch (отправка действия)

Функция для запуска действия:

```javascript
dispatch({ type: 'INCREMENT' });
dispatch({ type: 'SET_VALUE', payload: 10 });
```

---

## Пример 1: Простой счётчик

```javascript
import React, { useReducer } from 'react';

function Counter() {
  // Reducer функция
  function counterReducer(state, action) {
    switch (action.type) {
      case 'INCREMENT':
        return { count: state.count + 1 };
      case 'DECREMENT':
        return { count: state.count - 1 };
      case 'RESET':
        return { count: 0 };
      default:
        return state;
    }
  }

  const initialState = { count: 0 };
  const [state, dispatch] = useReducer(counterReducer, initialState);

  return (
    <div>
      <p>Счетчик: {state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>Увеличить</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>Уменьшить</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Сбросить</button>
    </div>
  );
}

export default Counter;
```

Результат:
```
Счетчик: 0
[Увеличить] [Уменьшить] [Сбросить]

После клика на Увеличить:
Счетчик: 1
```

---

## Пример 2: Counter с payload (данные)

**Payload** — это данные, которые передаются с action:

```javascript
import React, { useReducer } from 'react';

function AdvancedCounter() {
  function counterReducer(state, action) {
    switch (action.type) {
      case 'INCREMENT':
        return { count: state.count + action.payload };
      case 'DECREMENT':
        return { count: state.count - action.payload };
      case 'SET':
        return { count: action.payload };
      case 'RESET':
        return { count: 0 };
      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  return (
    <div>
      <p>Счетчик: {state.count}</p>
      
      <button onClick={() => dispatch({ type: 'INCREMENT', payload: 1 })}>
        +1
      </button>
      <button onClick={() => dispatch({ type: 'INCREMENT', payload: 5 })}>
        +5
      </button>
      <button onClick={() => dispatch({ type: 'DECREMENT', payload: 1 })}>
        -1
      </button>
      
      <button onClick={() => dispatch({ type: 'SET', payload: 100 })}>
        Установить 100
      </button>
      
      <button onClick={() => dispatch({ type: 'RESET' })}>
        Сбросить
      </button>
    </div>
  );
}

export default AdvancedCounter;
```

---

## Пример 3: Форма с несколькими полями

Это идеальный случай для useReducer:

```javascript
import React, { useReducer } from 'react';

function FormReducer() {
  function formReducer(state, action) {
    switch (action.type) {
      case 'SET_NAME':
        return { ...state, name: action.payload };
      case 'SET_EMAIL':
        return { ...state, email: action.payload };
      case 'SET_AGE':
        return { ...state, age: action.payload };
      case 'SET_COUNTRY':
        return { ...state, country: action.payload };
      case 'RESET':
        return initialState;
      default:
        return state;
    }
  }

  const initialState = {
    name: '',
    email: '',
    age: '',
    country: ''
  };

  const [state, dispatch] = useReducer(formReducer, initialState);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Данные формы:', state);
    dispatch({ type: 'RESET' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Имя:</label>
        <input
          value={state.name}
          onChange={(e) => dispatch({ type: 'SET_NAME', payload: e.target.value })}
        />
      </div>

      <div>
        <label>Email:</label>
        <input
          type="email"
          value={state.email}
          onChange={(e) => dispatch({ type: 'SET_EMAIL', payload: e.target.value })}
        />
      </div>

      <div>
        <label>Возраст:</label>
        <input
          type="number"
          value={state.age}
          onChange={(e) => dispatch({ type: 'SET_AGE', payload: e.target.value })}
        />
      </div>

      <div>
        <label>Страна:</label>
        <select
          value={state.country}
          onChange={(e) => dispatch({ type: 'SET_COUNTRY', payload: e.target.value })}
        >
          <option>Выбрать</option>
          <option>Россия</option>
          <option>Украина</option>
          <option>Беларусь</option>
        </select>
      </div>

      <button type="submit">Отправить</button>
      <button type="button" onClick={() => dispatch({ type: 'RESET' })}>
        Очистить
      </button>
    </form>
  );
}

export default FormReducer;
```

---

## Пример 4: Todo список

Классический пример для useReducer:

```javascript
import React, { useReducer } from 'react';

function TodoList() {
  function todoReducer(state, action) {
    switch (action.type) {
      case 'ADD_TODO':
        return {
          todos: [
            ...state.todos,
            { id: Date.now(), text: action.payload, completed: false }
          ]
        };
      
      case 'REMOVE_TODO':
        return {
          todos: state.todos.filter(todo => todo.id !== action.payload)
        };
      
      case 'TOGGLE_TODO':
        return {
          todos: state.todos.map(todo =>
            todo.id === action.payload
              ? { ...todo, completed: !todo.completed }
              : todo
          )
        };
      
      case 'RESET':
        return { todos: [] };
      
      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(todoReducer, { todos: [] });
  const [input, setInput] = React.useState('');

  const handleAddTodo = () => {
    if (input.trim()) {
      dispatch({ type: 'ADD_TODO', payload: input });
      setInput('');
    }
  };

  return (
    <div>
      <h1>Todo Список</h1>
      
      <div>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Добавить задачу..."
          onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
        />
        <button onClick={handleAddTodo}>Добавить</button>
      </div>

      <ul>
        {state.todos.map(todo => (
          <li key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
            />
            {todo.text}
            <button onClick={() => dispatch({ type: 'REMOVE_TODO', payload: todo.id })}>
              Удалить
            </button>
          </li>
        ))}
      </ul>

      <p>Всего задач: {state.todos.length}</p>
      <p>Завершено: {state.todos.filter(t => t.completed).length}</p>
      
      {state.todos.length > 0 && (
        <button onClick={() => dispatch({ type: 'RESET' })}>
          Очистить все
        </button>
      )}
    </div>
  );
}

export default TodoList;
```

---

## Пример 5: Асинхронный запрос (Loading, Error, Success)

```javascript
import React, { useReducer, useEffect } from 'react';

function DataFetcher() {
  function dataReducer(state, action) {
    switch (action.type) {
      case 'LOADING':
        return { status: 'loading', data: null, error: null };
      
      case 'SUCCESS':
        return { status: 'success', data: action.payload, error: null };
      
      case 'ERROR':
        return { status: 'error', data: null, error: action.payload };
      
      case 'RESET':
        return { status: 'idle', data: null, error: null };
      
      default:
        return state;
    }
  }

  const initialState = {
    status: 'idle',
    data: null,
    error: null
  };

  const [state, dispatch] = useReducer(dataReducer, initialState);

  const fetchData = async () => {
    dispatch({ type: 'LOADING' });
    
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
      if (!response.ok) throw new Error('Ошибка загрузки');
      
      const data = await response.json();
      dispatch({ type: 'SUCCESS', payload: data });
    } catch (error) {
      dispatch({ type: 'ERROR', payload: error.message });
    }
  };

  return (
    <div>
      <button onClick={fetchData}>Загрузить пост</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Сбросить</button>

      {state.status === 'loading' && <p>Загрузка...</p>}
      
      {state.status === 'success' && state.data && (
        <div>
          <h2>{state.data.title}</h2>
          <p>{state.data.body}</p>
        </div>
      )}
      
      {state.status === 'error' && (
        <p style={{ color: 'red' }}>Ошибка: {state.error}</p>
      )}
    </div>
  );
}

export default DataFetcher;
```

---

## Пример 6: Несколько actions в одном типе

Используй payload для разных данных в одном action:

```javascript
function counterReducer(state, action) {
  switch (action.type) {
    case 'CHANGE':
      return {
        ...state,
        count: action.payload.value,
        operation: action.payload.operation
      };
    
    case 'RESET':
      return { count: 0, operation: null };
    
    default:
      return state;
  }
}

// Использование:
dispatch({
  type: 'CHANGE',
  payload: { value: 10, operation: 'INCREMENT' }
});
```

---

## Инициализация State с функцией

Для сложной инициализации используй функцию:

```javascript
function initializeState(initialCount) {
  return {
    count: initialCount,
    history: [initialCount],
    timestamp: new Date()
  };
}

function Counter({ initialCount = 0 }) {
  const [state, dispatch] = useReducer(
    counterReducer,
    initialCount,
    initializeState  // Функция инициализации
  );

  return <div>{state.count}</div>;
}
```

---

## Лучшие практики

### Структурирование reducer функции

Держи reducer отдельно от компонента:

```javascript
// reducers/counterReducer.js
export function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

// components/Counter.js
import { counterReducer } from '../reducers/counterReducer';

function Counter() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });
  // ...
}
```

---

### Создание action creators

Функции для создания actions:

```javascript
export const INCREMENT = () => ({ type: 'INCREMENT' });
export const DECREMENT = () => ({ type: 'DECREMENT' });
export const SET_VALUE = (value) => ({ type: 'SET_VALUE', payload: value });

// Использование:
dispatch(INCREMENT());
dispatch(SET_VALUE(10));
```

---

### Определение типов actions в константах

Избегай опечаток:

```javascript
const ACTIONS = {
  INCREMENT: 'INCREMENT',
  DECREMENT: 'DECREMENT',
  RESET: 'RESET'
};

function counterReducer(state, action) {
  switch (action.type) {
    case ACTIONS.INCREMENT:
      return { count: state.count + 1 };
    case ACTIONS.DECREMENT:
      return { count: state.count - 1 };
    case ACTIONS.RESET:
      return { count: 0 };
    default:
      return state;
  }
}
```

---

## Правила использования useReducer

### ДЕЛАЙ:
1. Используй для сложного state
2. Держи reducer функцию чистой (без побочных эффектов)
3. Возвращай новый объект, не мутируй state
4. Используй payload для передачи данных
5. Определяй типы actions в константах

### НЕ ДЕЛАЙ:
1. Не вызывай dispatch внутри reducer функции
2. Не мутируй исходный state напрямую
3. Не используй для простого state (используй useState)
4. Не выполняй асинхронные операции в reducer
5. Не забывай default case в switch

---

## Таблица действий

```javascript
// Простое число
{ type: 'INCREMENT' }

// С данными
{ type: 'SET_VALUE', payload: 100 }

// С несколькими данными
{ type: 'UPDATE', payload: { name: 'John', age: 30 } }

// С объектом
{ type: 'TOGGLE_TODO', payload: { id: 1, completed: true } }
```

---

## Выводы

**useReducer — это для управления сложным состоянием компонента!**

- useReducer подходит для состояния с множеством подзначений
- Reducer функция должна быть чистой (без побочных эффектов)
- Dispatch используется для отправки actions
- Payload передаёт данные с action
- Лучше useState для состояния, зависящего от предыдущего

**Выбирай useReducer когда логика state становится сложной — код будет понятнее!**
