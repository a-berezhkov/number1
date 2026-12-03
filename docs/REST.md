# REST API: Полное руководство с примерами на JavaScript

## Что такое REST?

**REST** (Representational State Transfer) — это архитектурный стиль для разработки веб-сервисов. REST API позволяет клиентам (например, веб-приложениям) взаимодействовать с сервером через HTTP протокол.

**Ключевые принципы REST:**
- Использует стандартные HTTP методы (GET, POST, PUT, DELETE, PATCH)
- Работает с ресурсами (представленными URL)
- Не сохраняет состояние клиента (stateless)
- Использует стандартные HTTP статус-коды
- Возвращает данные обычно в формате JSON

---

## HTTP методы в REST

### 1. GET — получение данных

Используется для чтения данных с сервера. Не изменяет данные.

```javascript
// Пример 1: Простой GET запрос
fetch('https://api.example.com/users')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Ошибка:', error));

// Пример 2: GET с параметрами
fetch('https://api.example.com/users?page=1&limit=10')
  .then(response => response.json())
  .then(data => console.log(data));

// Пример 3: GET конкретного ресурса
fetch('https://api.example.com/users/123')
  .then(response => response.json())
  .then(user => console.log(user));

// Пример 4: GET с опциями и заголовками
fetch('https://api.example.com/users', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer token-here'
  }
})
  .then(response => {
    if (!response.ok) throw new Error('Ошибка сервера');
    return response.json();
  })
  .then(data => console.log(data))
  .catch(error => console.error('Ошибка:', error));
```

---

### 2. POST — создание новых данных

Используется для создания новых ресурсов на сервере.

```javascript
// Пример 1: Создание нового пользователя
fetch('https://api.example.com/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Иван',
    email: 'ivan@example.com',
    age: 28
  })
})
  .then(response => response.json())
  .then(newUser => console.log('Пользователь создан:', newUser))
  .catch(error => console.error('Ошибка:', error));

// Пример 2: Создание поста
const createPost = async (title, content, userId) => {
  const response = await fetch('https://api.example.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer my-token'
    },
    body: JSON.stringify({
      title,
      content,
      userId,
      createdAt: new Date().toISOString()
    })
  });
  
  if (!response.ok) {
    throw new Error(`Ошибка ${response.status}: ${response.statusText}`);
  }
  
  return response.json();
};

// Использование
createPost('Мой первый пост', 'Содержимое поста', 1)
  .then(post => console.log('Пост создан:', post))
  .catch(error => console.error('Ошибка:', error));

// Пример 3: Загрузка файла
const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch('https://api.example.com/upload', {
    method: 'POST',
    body: formData
  });
  
  return response.json();
};
```

---

### 3. PUT — полное обновление данных

Используется для полного обновления существующего ресурса.

```javascript
// Пример 1: Обновление пользователя
fetch('https://api.example.com/users/123', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Петр',
    email: 'petr@example.com',
    age: 30
  })
})
  .then(response => response.json())
  .then(updatedUser => console.log('Пользователь обновлен:', updatedUser));

// Пример 2: Асинхронное обновление
const updateUser = async (userId, userData) => {
  const response = await fetch(`https://api.example.com/users/${userId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer token'
    },
    body: JSON.stringify(userData)
  });
  
  if (response.status === 404) {
    throw new Error('Пользователь не найден');
  }
  
  return response.json();
};
```

---

### 4. PATCH — частичное обновление данных

Используется для обновления только части полей ресурса.

```javascript
// Пример 1: Обновление только имени
fetch('https://api.example.com/users/123', {
  method: 'PATCH',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Николай'
  })
})
  .then(response => response.json())
  .then(updatedUser => console.log('Имя обновлено:', updatedUser));

// Пример 2: Обновление профиля
const updateProfile = async (userId, changes) => {
  const response = await fetch(`https://api.example.com/users/${userId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(changes)
  });
  
  return response.json();
};

// Использование - обновляем только email
updateProfile(123, { email: 'new@example.com' })
  .then(user => console.log('Профиль обновлен:', user));
```

---

### 5. DELETE — удаление данных

Используется для удаления ресурсов.

```javascript
// Пример 1: Простое удаление
fetch('https://api.example.com/users/123', {
  method: 'DELETE',
  headers: {
    'Authorization': 'Bearer token'
  }
})
  .then(response => {
    if (response.status === 204) {
      console.log('Пользователь удален');
    } else {
      return response.json();
    }
  });

// Пример 2: Удаление с обработкой ошибок
const deleteUser = async (userId) => {
  const response = await fetch(`https://api.example.com/users/${userId}`, {
    method: 'DELETE',
    headers: {
      'Authorization': 'Bearer token'
    }
  });
  
  if (response.status === 204) {
    return true;
  } else if (response.status === 404) {
    throw new Error('Пользователь не найден');
  } else if (response.status === 403) {
    throw new Error('Нет прав доступа');
  } else {
    throw new Error('Ошибка удаления');
  }
};
```

---

## HTTP Статус-коды

### Успешные ответы (2xx)

| Код | Название | Описание |
|-----|----------|---------|
| **200** | OK | Запрос успешно обработан |
| **201** | Created | Ресурс успешно создан |
| **204** | No Content | Успешно, но ответа нет (обычно DELETE) |

```javascript
// Пример обработки разных статус-кодов
const handleResponse = async (response) => {
  if (response.status === 200) {
    console.log('Данные получены успешно');
    return response.json();
  } else if (response.status === 201) {
    console.log('Ресурс создан');
    return response.json();
  } else if (response.status === 204) {
    console.log('Успешно, данные не требуются');
    return null;
  }
};
```

### Ошибки клиента (4xx)

| Код | Название | Описание |
|-----|----------|---------|
| **400** | Bad Request | Неверный формат запроса |
| **401** | Unauthorized | Требуется авторизация |
| **403** | Forbidden | Доступ запрещен |
| **404** | Not Found | Ресурс не найден |
| **422** | Unprocessable Entity | Ошибка валидации данных |

```javascript
// Пример обработки ошибок клиента
fetch('https://api.example.com/users/999')
  .then(response => {
    if (response.status === 404) {
      throw new Error('Пользователь не найден');
    } else if (response.status === 401) {
      throw new Error('Требуется авторизация');
    } else if (response.status === 403) {
      throw new Error('Нет доступа');
    }
    return response.json();
  })
  .catch(error => console.error('Ошибка:', error.message));
```

### Ошибки сервера (5xx)

| Код | Название | Описание |
|-----|----------|---------|
| **500** | Internal Server Error | Ошибка сервера |
| **502** | Bad Gateway | Плохой шлюз |
| **503** | Service Unavailable | Сервис недоступен |

```javascript
// Пример обработки ошибок сервера
const fetchWithRetry = async (url, options = {}, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, options);
      
      if (response.status >= 500) {
        throw new Error('Ошибка сервера');
      }
      
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      if (i === retries - 1) throw error;
      console.log(`Повторная попытка ${i + 1}/${retries}...`);
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
};
```

---

## Практические примеры

### Пример 1: Получение списка товаров

```javascript
const getProducts = async (filters = {}) => {
  const params = new URLSearchParams(filters);
  const url = `https://api.shop.com/products?${params}`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Ошибка получения товаров: ${response.status}`);
  }
  
  return response.json();
};

// Использование
getProducts({ category: 'electronics', sort: 'price' })
  .then(products => console.log('Товары:', products))
  .catch(error => console.error(error.message));
```

### Пример 2: Создание заказа

```javascript
const createOrder = async (items, shippingAddress) => {
  const response = await fetch('https://api.shop.com/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify({
      items,
      shippingAddress,
      totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: 'pending',
      createdAt: new Date().toISOString()
    })
  });
  
  if (response.status === 201) {
    return response.json();
  } else if (response.status === 400) {
    const error = await response.json();
    throw new Error(`Ошибка валидации: ${error.message}`);
  } else if (response.status === 401) {
    throw new Error('Требуется вход в аккаунт');
  } else {
    throw new Error('Ошибка создания заказа');
  }
};

// Использование
const orderItems = [
  { id: 1, name: 'Ноутбук', price: 999, quantity: 1 },
  { id: 2, name: 'Мышь', price: 29, quantity: 2 }
];

const address = {
  street: 'Ул. Примеров, 123',
  city: 'Москва',
  zipCode: '123456'
};

createOrder(orderItems, address)
  .then(order => console.log('Заказ создан:', order.id))
  .catch(error => console.error(error.message));
```

### Пример 3: Класс API Client

```javascript
class APIClient {
  constructor(baseURL, token = null) {
    this.baseURL = baseURL;
    this.token = token;
  }
  
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    try {
      const response = await fetch(url, {
        ...options,
        headers
      });
      
      if (response.status === 401) {
        throw new Error('Сессия истекла');
      }
      
      if (response.status === 403) {
        throw new Error('Нет прав доступа');
      }
      
      if (response.status >= 500) {
        throw new Error('Ошибка сервера');
      }
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Неизвестная ошибка');
      }
      
      if (response.status === 204) {
        return null;
      }
      
      return response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
  
  get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }
  
  post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
  
  put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }
  
  patch(endpoint, data) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data)
    });
  }
  
  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

// Использование
const api = new APIClient('https://api.example.com', localStorage.getItem('token'));

api.get('/users/123')
  .then(user => console.log('Пользователь:', user))
  .catch(error => console.error('Ошибка:', error.message));

api.post('/users', {
  name: 'Иван',
  email: 'ivan@example.com'
})
  .then(newUser => console.log('Создан:', newUser))
  .catch(error => console.error('Ошибка:', error.message));

api.patch('/users/123', { email: 'newemail@example.com' })
  .then(updated => console.log('Обновлено:', updated))
  .catch(error => console.error('Ошибка:', error.message));

api.delete('/users/123')
  .then(() => console.log('Удалено'))
  .catch(error => console.error('Ошибка:', error.message));
```

---

## Лучшие практики

**ДЕЛАЙ:**
- Используй правильные HTTP методы для каждой операции
- Обрабатывай все возможные статус-коды
- Используй baseURL для API клиента
- Добавляй обработку ошибок и retry логику
- Используй Bearer токены для авторизации
- Валидируй данные перед отправкой
- Используй URLSearchParams для параметров

**НЕ ДЕЛАЙ:**
- Не передавай чувствительные данные в URL параметрах
- Не забывай устанавливать правильные Content-Type заголовки
- Не игнорируй ошибки сервера
- Не используй GET для изменения данных
- Не забывай про CORS при кросс-доменных запросах

---

## Полный пример: TODO приложение

```javascript
class TodoAPI {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }
  
  async getTodos() {
    return fetch(`${this.baseURL}/todos`)
      .then(r => r.json());
  }
  
  async getTodo(id) {
    return fetch(`${this.baseURL}/todos/${id}`)
      .then(r => r.json());
  }
  
  async createTodo(title, description) {
    return fetch(`${this.baseURL}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        description,
        completed: false,
        createdAt: new Date().toISOString()
      })
    }).then(r => r.json());
  }
  
  async updateTodo(id, updates) {
    return fetch(`${this.baseURL}/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    }).then(r => r.json());
  }
  
  async toggleTodo(id, completed) {
    return fetch(`${this.baseURL}/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed })
    }).then(r => r.json());
  }
  
  async deleteTodo(id) {
    return fetch(`${this.baseURL}/todos/${id}`, {
      method: 'DELETE'
    });
  }
}

// Использование
const todoAPI = new TodoAPI('https://api.example.com');

todoAPI.getTodos()
  .then(todos => console.log('Все задачи:', todos));

todoAPI.createTodo('Купить хлеб', 'Нужно купить хлеб в магазине')
  .then(newTodo => console.log('Создана задача:', newTodo));

todoAPI.toggleTodo(1, true)
  .then(updated => console.log('Задача выполнена:', updated));

todoAPI.updateTodo(1, { description: 'Новое описание' })
  .then(updated => console.log('Задача обновлена:', updated));

todoAPI.deleteTodo(1)
  .then(() => console.log('Задача удалена'));
```

---

## Выводы

| Концепция | Описание |
|-----------|---------|
| **REST** | Архитектурный стиль для веб-сервисов |
| **HTTP методы** | GET, POST, PUT, PATCH, DELETE |
| **Статус-коды** | 2xx (успех), 4xx (ошибка клиента), 5xx (сервер) |
| **Headers** | Дополнительная информация о запросе |
| **Fetch API** | Встроенный инструмент JavaScript |
| **APIClient** | Класс-обертка для удобной работы |

REST API — это стандартный способ взаимодействия между клиентом и сервером!
