# Асинхронность в JavaScript

## Что такое асинхронный код?

**Асинхронный код** — это код, который не выполняется сразу, а требует времени на выполнение. Во время ожидания программа может выполнять другие задачи.

Примеры асинхронных операций:
- Загрузка данных с сервера (API запросы)
- Чтение файлов
- Таймеры (setTimeout, setInterval)
- Запросы к базе данных
- Пользовательские события

---

## Promise (Обещание)

**Promise** — это объект JavaScript, который представляет результат асинхронной операции. Он может быть в одном из трёх состояний:

1. Pending (ожидание) — операция ещё выполняется
2. Fulfilled (выполнено) — операция успешно завершилась
3. Rejected (отклонено) — операция завершилась с ошибкой

### Создание Promise

```javascript
const myPromise = new Promise((resolve, reject) => {
  // resolve — функция для успешного завершения
  // reject — функция для завершения с ошибкой

  const success = true;

  if (success) {
    resolve('Операция успешна!');
  } else {
    reject('Операция не удалась!');
  }
});
```

### Простой пример Promise

```javascript
function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    // Имитируем загрузку данных
    setTimeout(() => {
      if (userId > 0) {
        resolve({ id: userId, name: 'Иван', email: 'ivan@example.com' });
      } else {
        reject('Неверный ID пользователя');
      }
    }, 2000);
  });
}

// Использование:
fetchUserData(1); // После 2 секунд вернет данные пользователя
fetchUserData(-1); // После 2 секунд вернет ошибку
```

---

## then/catch - Обработка Promise

**then** вызывается при успешном выполнении Promise.
**catch** вызывается при ошибке.

### Синтаксис

```javascript
promise
  .then(result => {
    // Выполняется если Promise успешен (fulfilled)
    console.log('Результат:', result);
  })
  .catch(error => {
    // Выполняется если Promise отклонен (rejected)
    console.log('Ошибка:', error);
  });
```

### Пример 1: Простая обработка

```javascript
function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({ id: userId, name: 'Иван' });
      } else {
        reject('Неверный ID');
      }
    }, 1000);
  });
}

// Правильная обработка
fetchUserData(1)
  .then(user => {
    console.log('Пользователь загружен:', user.name);
  })
  .catch(error => {
    console.log('Ошибка при загрузке:', error);
  });

// Результат (через 1 секунду):
// Пользователь загружен: Иван
```

---

### Пример 2: Цепочка then

```javascript
function getUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, name: 'Иван', postIds: [1, 2, 3] });
    }, 1000);
  });
}

function getPost(postId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: postId, title: `Пост ${postId}`, content: 'Содержание' });
    }, 500);
  });
}

// Цепочка then
getUser(1)
  .then(user => {
    console.log('Пользователь:', user.name);
    return getPost(user.postIds[0]); // Возвращаем новый Promise
  })
  .then(post => {
    console.log('Первый пост:', post.title);
    return getPost(2); // Ещё один Promise
  })
  .then(post => {
    console.log('Второй пост:', post.title);
  })
  .catch(error => {
    console.log('Ошибка:', error);
  });

// Результат:
// Пользователь: Иван
// Первый пост: Пост 1
// Второй пост: Пост 2
```

---

### Пример 3: Параллельные Promise

```javascript
function getUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id, name: 'Иван' }), 1000);
  });
}

function getPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ id: 1, title: 'Пост 1' }]), 800);
  });
}

function getComments(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ id: 1, text: 'Комментарий 1' }]), 600);
  });
}

// Promise.all - ждёт когда все Promise выполнятся
Promise.all([
  getUser(1),
  getPosts(1),
  getComments(1)
])
  .then(([user, posts, comments]) => {
    console.log('Пользователь:', user.name);
    console.log('Посты:', posts.length);
    console.log('Комментарии:', comments.length);
  })
  .catch(error => console.log('Ошибка:', error));

// Результат (через 1000ms, т.к. getUser самый долгий):
// Пользователь: Иван
// Посты: 1
// Комментарии: 1
```

---

## Fetch - HTTP запросы

**Fetch** — встроенная функция JavaScript для выполнения HTTP запросов. Она возвращает Promise.

### Базовый синтаксис

```javascript
fetch(url, options)
  .then(response => response.json()) // Парсируем JSON
  .then(data => console.log(data))    // Работаем с данными
  .catch(error => console.log(error)) // Обработка ошибок
```

### Пример 1: GET запрос

```javascript
// Получение списка постов с публичного API
fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => {
    console.log('Статус:', response.status); // 200
    console.log('OK:', response.ok); // true
    return response.json(); // Парсируем JSON
  })
  .then(post => {
    console.log('Пост:', post.title);
  })
  .catch(error => {
    console.log('Ошибка сети:', error);
  });

// Результат:
// Статус: 200
// OK: true
// Пост: sunt aut facere repellat provident occaecati excepturi optio reprehenderit
```

---

### Пример 2: POST запрос

```javascript
const newPost = {
  title: 'Мой новый пост',
  body: 'Это содержание поста',
  userId: 1
};

fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(newPost)
})
  .then(response => response.json())
  .then(data => {
    console.log('Пост создан:', data.id);
    console.log('Заголовок:', data.title);
  })
  .catch(error => console.log('Ошибка:', error));

// Результат:
// Пост создан: 101
// Заголовок: Мой новый пост
```

---

### Пример 3: Загрузка данных с обработкой ошибок

```javascript
function fetchUserProfile(userId) {
  return fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP ошибка! Статус: ${response.status}`);
      }
      return response.json();
    })
    .then(user => {
      console.log('Пользователь загружен:', user.name);
      return user;
    })
    .catch(error => {
      console.log('Ошибка при загрузке профиля:', error.message);
      throw error; // Пробрасываем ошибку дальше
    });
}

fetchUserProfile(1); // Успех
fetchUserProfile(999); // 404 ошибка
```

---

## async/await - Современный синтаксис

**async/await** — это синтаксический сахар для работы с Promise, который делает асинхронный код похожим на синхронный.

- **async** — ключевое слово перед функцией, которая работает с Promise
- **await** — ожидает выполнения Promise (только внутри async функции)

### Базовый синтаксис

```javascript
async function myFunction() {
  try {
    const result = await somePromise; // Ожидаем Promise
    console.log(result);
  } catch (error) {
    console.log('Ошибка:', error);
  }
}
```

### Пример 1: Простой async/await

```javascript
function getUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, name: 'Иван', age: 25 });
    }, 1000);
  });
}

// С then/catch
getUser(1)
  .then(user => console.log('Пользователь:', user.name))
  .catch(error => console.log('Ошибка:', error));

// С async/await (современный способ)
async function loadUser() {
  try {
    const user = await getUser(1);
    console.log('Пользователь:', user.name);
  } catch (error) {
    console.log('Ошибка:', error);
  }
}

loadUser();

// Результат:
// Пользователь: Иван
```

---

### Пример 2: Последовательные запросы

```javascript
function getUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id, name: 'Иван' }), 1000);
  });
}

function getPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ id: 1, title: 'Пост 1' }]), 800);
  });
}

function getComments(postId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ id: 1, text: 'Комментарий' }]), 600);
  });
}

// С then/catch (сложнее читается)
function loadAllData_old(userId) {
  return getUser(userId)
    .then(user => getPosts(user.id).then(posts => ({ user, posts })))
    .then(({ user, posts }) => 
      getComments(posts[0].id).then(comments => ({ user, posts, comments }))
    );
}

// С async/await (легче читается)
async function loadAllData(userId) {
  const user = await getUser(userId);
  const posts = await getPosts(user.id);
  const comments = await getComments(posts[0].id);
  
  return { user, posts, comments };
}

loadAllData(1).then(data => {
  console.log('Пользователь:', data.user.name);
  console.log('Посты:', data.posts.length);
  console.log('Комментарии:', data.comments.length);
});

// Результат (через 2.4 секунды):
// Пользователь: Иван
// Посты: 1
// Комментарии: 1
```

---

### Пример 3: Параллельные запросы с async/await

```javascript
async function loadUserData(userId) {
  try {
    // Способ 1: Последовательно (медленнее - ждёт каждый)
    // const user = await getUser(userId);
    // const posts = await getPosts(userId);
    // const comments = await getComments(userId);

    // Способ 2: Параллельно (быстрее - начинаются одновременно)
    const [user, posts, comments] = await Promise.all([
      getUser(userId),
      getPosts(userId),
      getComments(userId)
    ]);

    return { user, posts, comments };
  } catch (error) {
    console.log('Ошибка:', error);
  }
}

loadUserData(1).then(data => {
  console.log(data);
});
```

---

## Практические примеры

### Пример 1: Загрузка данных с сервера в React

```javascript
import React, { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // С async/await
    const loadUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Ошибка при загрузке');
        
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default UserList;
```

---

### Пример 2: Отправка формы

```javascript
async function submitForm(formData) {
  try {
    const response = await fetch('/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      throw new Error('Ошибка при отправке формы');
    }

    const result = await response.json();
    console.log('Пользователь создан:', result);
    return result;
  } catch (error) {
    console.log('Ошибка:', error.message);
  }
}

// Использование:
submitForm({ name: 'Иван', email: 'ivan@example.com' });
```

---

### Пример 3: Загрузка изображений

```javascript
async function loadImages(imageUrls) {
  try {
    const promises = imageUrls.map(url =>
      fetch(url).then(response => response.blob())
    );

    const images = await Promise.all(promises);
    console.log('Все изображения загружены:', images.length);
    return images;
  } catch (error) {
    console.log('Ошибка при загрузке изображений:', error);
  }
}

// Использование:
loadImages([
  'https://example.com/image1.jpg',
  'https://example.com/image2.jpg',
  'https://example.com/image3.jpg'
]);
```

---

### Пример 4: Повторная попытка при ошибке (Retry)

```javascript
async function fetchWithRetry(url, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      console.log(`Попытка ${i + 1} не удалась:`, error.message);
      
      if (i === maxRetries - 1) {
        throw error; // Последняя попытка
      }
      
      // Ждёт перед следующей попыткой
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
}

// Использование:
fetchWithRetry('https://api.example.com/data')
  .then(data => console.log('Данные загружены:', data))
  .catch(error => console.log('Ошибка:', error));
```

---

### Пример 5: Таймаут для fetch запроса

```javascript
async function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    
    if (!response.ok) throw new Error('Ошибка ответа сервера');
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      console.log('Запрос отменён по таймауту');
    }
    throw error;
  }
}

// Использование:
fetchWithTimeout('https://api.example.com/slow-endpoint', 3000)
  .then(data => console.log(data))
  .catch(error => console.log('Ошибка:', error.message));
```

---

## Сравнение: Promise vs async/await

| Аспект | Promise (then/catch) | async/await |
|--------|----------------------|-------------|
| Читаемость | Цепочка then | Похоже на синхронный код |
| Обработка ошибок | .catch() | try/catch |
| Последовательные операции | Callback hell | Линейный код |
| Параллельные операции | Promise.all() | Promise.all() + await |
| Поддержка старых браузеров | Лучше | Требует полифилл |
| Скорость | Одинакова | Одинакова |

---

## Правила работы с async кодом

### ДЕЛАЙ:
1. Используй async/await для новых проектов (современнее и читабельнее)
2. Всегда обрабатывай ошибки (try/catch или .catch())
3. Используй Promise.all для параллельных операций
4. Добавляй таймауты для сетевых запросов
5. Возвращай Promise из async функции

### НЕ ДЕЛАЙ:
1. Не забывай await перед Promise (или получишь вместо данных сам Promise)
2. Не вызывай async функцию без обработки ошибок
3. Не используй await в неправильном месте (только в async функции)
4. Не создавай бесконечные цепочки then
5. Не игнорируй ошибки в асинхронном коде

---

## Выводы

**Асинхронность — это основа современного JavaScript!**

- Promise представляет результат асинхронной операции
- then/catch используется для обработки Promise
- Fetch выполняет HTTP запросы
- async/await — современный способ работы с Promise
- Всегда обрабатывай ошибки в асинхронном коде

**Выбирай async/await вместо then/catch — код будет понятнее и проще для поддержки!**
