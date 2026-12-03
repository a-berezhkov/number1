# useEffect Hook в React

## Что такое useEffect?

**useEffect** — это хук React, который позволяет выполнять побочные эффекты (side effects) в функциональных компонентах.

Он вызывается после рендера компонента и может использоваться для:
- Загрузка данных с сервера (API запросы)
- Подписка на события (addEventListener)
- Таймеры и интервалы
- Работа с localStorage
- Изменение DOM напрямую

---

## Базовый синтаксис

```jsx
import React, { useEffect } from 'react';

function MyComponent() {
  useEffect(() => {
    // Код, который выполнится после рендеринга
    console.log('Компонент отрендерился!');
  });

  return <div>Hello World</div>;
}
```

---

## useEffect с Dependency Array (Массив зависимостей)

Dependency array контролирует, когда useEffect выполнится:

### Вариант 1: Без dependency array (выполняется после каждого рендеринга)

```jsx
function Counter() {
  const [count, setCount] = React.useState(0);

  useEffect(() => {
    console.log('Эффект выполнился! Счетчик:', count);
  }); // Нет массива - выполнится после каждого рендеринга

  return (
    <div>
      <p>Счетчик: {count}</p>
      <button onClick={() => setCount(count + 1)}>Увеличить</button>
    </div>
  );
}
```

Результат при клике на кнопку:
```
Эффект выполнился! Счетчик: 0
Эффект выполнился! Счетчик: 1
Эффект выполнился! Счетчик: 2
...
```

---

### Вариант 2: Пустой dependency array (выполнится один раз при монтировании)

```jsx
function DataFetcher() {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    console.log('Загрузка данных...');
    
    // Имитация API запроса
    setTimeout(() => {
      setData({ name: 'Иван', age: 25 });
      setLoading(false);
    }, 2000);
  }, []); // Пустой массив - выполнится только один раз

  if (loading) return <p>Загрузка...</p>;
  return <p>{data.name}, {data.age} лет</p>;
}
```

Результат:
```
Загрузка данных...
(ждёт 2 секунды)
Иван, 25 лет
```

---

### Вариант 3: Dependency array с переменными (выполнится при изменении зависимостей)

```jsx
function UserProfile({ userId }) {
  const [user, setUser] = React.useState(null);

  useEffect(() => {
    console.log('Загрузка пользователя:', userId);
    
    // Загружаем пользователя
    setUser({ id: userId, name: `Пользователь ${userId}` });
  }, [userId]); // Выполнится когда userId изменится

  return user ? <p>Пользователь: {user.name}</p> : <p>Загрузка...</p>;
}

// Использование:
// <UserProfile userId={1} /> → выполнит эффект
// <UserProfile userId={1} /> → эффект НЕ выполнится (userId не изменился)
// <UserProfile userId={2} /> → выполнит эффект (userId изменился)
```

---

## Cleanup функция (Очистка)

Cleanup функция выполняется перед удалением компонента или перед повторным выполнением эффекта.

### Пример 1: Подписка на событие

```jsx
function WindowResizer() {
  const [width, setWidth] = React.useState(window.innerWidth);

  useEffect(() => {
    console.log('Добавляем слушатель resize');

    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup функция - удалим слушатель при размонтировании
    return () => {
      console.log('Удаляем слушатель resize');
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <p>Ширина окна: {width}px</p>;
}
```

---

### Пример 2: Таймер

```jsx
function Timer() {
  const [seconds, setSeconds] = React.useState(0);

  useEffect(() => {
    console.log('Запускаем таймер');

    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    // Cleanup функция - очистим интервал
    return () => {
      console.log('Останавливаем таймер');
      clearInterval(interval);
    };
  }, []);

  return <p>Прошло секунд: {seconds}</p>;
}
```

---

### Пример 3: localStorage

```jsx
function ThemeToggle() {
  const [theme, setTheme] = React.useState(() => {
    // Инициализируем из localStorage
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    console.log('Сохраняем тему:', theme);
    
    // Сохраняем тему в localStorage
    localStorage.setItem('theme', theme);

    // Cleanup функция (опционально)
    return () => {
      console.log('Компонент удален, но данные в localStorage сохранены');
    };
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div>
      <p>Текущая тема: {theme}</p>
      <button onClick={toggleTheme}>Переключить тему</button>
    </div>
  );
}
```

---

## Множественные useEffect

Можно использовать несколько useEffect в одном компоненте. Каждый будет выполнять свою задачу:

```jsx
function UserProfile({ userId }) {
  const [user, setUser] = React.useState(null);
  const [posts, setPosts] = React.useState([]);

  // Первый эффект - загрузка пользователя
  useEffect(() => {
    console.log('Загружаем пользователя...');
    setUser({ id: userId, name: `Пользователь ${userId}` });
  }, [userId]);

  // Второй эффект - загрузка постов
  useEffect(() => {
    console.log('Загружаем посты...');
    setPosts([
      { id: 1, title: 'Пост 1' },
      { id: 2, title: 'Пост 2' }
    ]);
  }, [userId]);

  // Третий эффект - документ title
  useEffect(() => {
    document.title = user ? `Профиль ${user.name}` : 'Загрузка...';
  }, [user]);

  return (
    <div>
      {user && <h1>{user.name}</h1>}
      <ul>
        {posts.map(post => <li key={post.id}>{post.title}</li>)}
      </ul>
    </div>
  );
}
```

---

## Практические примеры

### Пример 1: Загрузка данных с API

```jsx
function PostList() {
  const [posts, setPosts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  useEffect(() => {
    setLoading(true);
    
    fetch('https://api.example.com/posts')
      .then(response => response.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Загрузка постов...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

---

### Пример 2: Поиск с дебаунсингом

```jsx
function SearchUsers() {
  const [query, setQuery] = React.useState('');
  const [results, setResults] = React.useState([]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    // Delay поиска на 500ms
    const timer = setTimeout(() => {
      console.log('Ищем:', query);
      // Имитация API запроса
      const mockResults = [
        { id: 1, name: 'Иван' },
        { id: 2, name: 'Иванов' }
      ].filter(user => user.name.toLowerCase().includes(query.toLowerCase()));
      
      setResults(mockResults);
    }, 500);

    // Cleanup функция - отменяем предыдущий поиск
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Поиск..."
      />
      <ul>
        {results.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

### Пример 3: Отслеживание положения мыши

```jsx
function MouseTracker() {
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div>
      <p>X: {position.x}, Y: {position.y}</p>
    </div>
  );
}
```

---

### Пример 4: Синхронизация вкладок браузера

```jsx
function SyncedCounter() {
  const [count, setCount] = React.useState(() => {
    return parseInt(localStorage.getItem('count') || '0');
  });

  useEffect(() => {
    // Слушаем изменения в других вкладках
    const handleStorageChange = (e) => {
      if (e.key === 'count') {
        setCount(parseInt(e.newValue || '0'));
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    // Сохраняем в localStorage при изменении
    localStorage.setItem('count', count.toString());
  }, [count]);

  return (
    <div>
      <p>Счетчик: {count}</p>
      <button onClick={() => setCount(count + 1)}>Увеличить</button>
      <p>Это значение синхронизируется со всеми вкладками!</p>
    </div>
  );
}
```

---

### Пример 5: Формирование списка с фильтром

```jsx
function FilteredList({ items, searchTerm }) {
  const [filteredItems, setFilteredItems] = React.useState([]);

  useEffect(() => {
    console.log('Фильтруем элементы по:', searchTerm);

    const filtered = items.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredItems(filtered);
  }, [items, searchTerm]);

  return (
    <ul>
      {filteredItems.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
```

---

## Правила использования useEffect

### ДЕЛАЙ:
1. Вызывай useEffect только на верхнем уровне компонента (не в условиях или циклах)
2. Используй dependency array для контроля выполнения
3. Возвращай cleanup функцию если нужно
4. Создавай несколько useEffect для разных целей
5. Используй пустой массив для инициализации данных

### НЕ ДЕЛАЙ:
1. Не вызывай useEffect внутри условий или циклов
2. Не забывай убирать слушатели событий в cleanup функции
3. Не вызывай асинхронную функцию напрямую в useEffect
4. Не забывай про dependency array (это может привести к бесконечным циклам)
5. Не мутируй state напрямую внутри useEffect

---

## Частые ошибки

### Ошибка 1: Бесконечный цикл

```jsx
// НЕПРАВИЛЬНО - Бесконечный цикл!
function BadComponent() {
  const [count, setCount] = React.useState(0);

  useEffect(() => {
    setCount(count + 1); // Это изменяет state
  }); // Нет dependency array - выполняется после каждого рендера
  // Рендер → useEffect → setCount → рендер → useEffect → ...
}
```

Решение:
```jsx
// ПРАВИЛЬНО
function GoodComponent() {
  const [count, setCount] = React.useState(0);

  useEffect(() => {
    setCount(count + 1);
  }, []); // Пустой массив - выполнится один раз
}
```

---

### Ошибка 2: Забыли добавить зависимость

```jsx
// НЕПРАВИЛЬНО
function SearchComponent({ userId }) {
  useEffect(() => {
    console.log('Загружаем данные для пользователя:', userId);
  }, []); // userId не в dependency array!
  // При изменении userId эффект не выполнится
}
```

Решение:
```jsx
// ПРАВИЛЬНО
function SearchComponent({ userId }) {
  useEffect(() => {
    console.log('Загружаем данные для пользователя:', userId);
  }, [userId]); // userId в dependency array
}
```

---

### Ошибка 3: Асинхронная функция напрямую

```jsx
// НЕПРАВИЛЬНО
function DataFetcher() {
  useEffect(async () => { // async на useEffect!
    const data = await fetch('/api/data');
  }, []);
}
```

Решение:
```jsx
// ПРАВИЛЬНО
function DataFetcher() {
  useEffect(() => {
    const fetchData = async () => {
      const data = await fetch('/api/data');
    };
    fetchData();
  }, []);
}
```

---

## Таблица сравнения варианта useEffect

| Вариант | Синтаксис | Когда выполняется |
|---------|-----------|-------------------|
| Без dependency array | useEffect(() => {...}) | После каждого рендера |
| Пустой dependency array | useEffect(() => {...}, []) | Один раз при монтировании |
| С зависимостями | useEffect(() => {...}, [dep1, dep2]) | При изменении зависимостей |
| С cleanup функцией | useEffect(() => { return () => {...} }, []) | Cleanup перед удалением |

---

## Выводы

**useEffect — это способ выполнить побочные эффекты в функциональных компонентах!**

- useEffect выполняется после рендеринга компонента
- Dependency array контролирует когда выполнять эффект
- Cleanup функция нужна для очистки ресурсов
- Один компонент может содержать множество useEffect
- Всегда добавляй нужные зависимости в dependency array

**Правильное использование useEffect делает компоненты более эффективными и предсказуемыми!**
