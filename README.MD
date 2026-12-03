# Frontend Шпаргалка

Полное руководство по React, JavaScript и веб-разработке с примерами и ссылками на документацию.

---

## Содержание

- [React](#react)
- [Концепции](#концепции)
- [JavaScript](#javascript)
- [Внешние ресурсы](#внешние-ресурсы)

---

## React

React — это JavaScript библиотека для создания пользовательских интерфейсов с использованием компонентов.

### Основные понятия React

#### Компонент
**Компонент** — это независимая, повторно используемая часть кода, которая описывает часть пользовательского интерфейса. Компоненты могут быть функциональными или классовыми и могут содержать состояние и методы жизненного цикла.

Смотри полную документацию: [Компоненты и Props](number1/docs/components.md)

#### Props (Свойства)
**Props** (properties, свойства) — это способ передачи данных в компонент. Они похожи на параметры функции.

Смотри полную документацию: [Компоненты и Props](number1/docs/components.md)

#### Virtual DOM
**Virtual DOM** — это концепция, используемая в React для оптимизации обновления пользовательского интерфейса. Вместо того чтобы напрямую изменять реальный DOM, React создает виртуальное представление DOM в памяти и сравнивает его с предыдущим состоянием, чтобы определить минимальные изменения.

Смотри полную документацию: [Virtual DOM](number1/docs/virtual-dom.md)

#### State (Состояние)
**State** — это объект, который хранит данные, которые могут изменяться со временем и влиять на отображение компонента.

Смотри полную документацию: [State в React](number1/docs/state.md)

---

### React Hooks (Встроенные хуки)

#### useState
**useState** — хук, который позволяет добавлять состояние функциональному компоненту. Он возвращает массив с текущим значением состояния и функцией для его обновления.

```javascript
const [count, setCount] = useState(0);

setCount(count + 1);                    // Прямое обновление
setCount(prevCount => prevCount + 1);   // Лучший способ
```

Смотри полную документацию: [State в React](number1/docs/state.md)

---

#### useEffect
**useEffect** — хук, который позволяет выполнять побочные эффекты в функциональных компонентах (загрузка данных, подписки, таймеры и т.д.).

```javascript
// Выполнится после каждого рендера
useEffect(() => {
  console.log('Компонент отрендерился');
});

// Выполнится один раз при монтировании
useEffect(() => {
  console.log('Компонент смонтирован');
}, []);

// Выполнится при изменении dependency
useEffect(() => {
  console.log('dependency изменился');
}, [dependency]);
```

Смотри полную документацию: [useEffect Hook](number1/docs/use-effect.md)

---

#### useReducer
**useReducer** — хук для управления сложным состоянием компонента. Используется когда логика обновления состояния сложная или часто выполняется.

```javascript
const [state, dispatch] = useReducer(reducer, initialState);

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
}
```

Смотри полную документацию: [useReducer Hook](number1/docs/use-reducer.md)

---

## Концепции

### URI, URL и URN

Иерархия идентификаторов ресурсов в интернете:

**URI** (Uniform Resource Identifier) — универсальный идентификатор ресурса
```
https://example.com/page?query=123#section
```

**URL** (Uniform Resource Locator) — подтип URI, который указывает на местоположение ресурса
```
https://example.com:443/search?q=javascript&lang=ru#results
│      │  │            │  │      │        │       │
│      │  │            │  │      │        │       └── Fragment (якорь)
│      │  │            │  │      │        └───────── Query (параметры)
│      │  │            │  │      └────────────────── Path (путь)
│      │  │            │  └───────────────────────── Port (порт)
│      │  │            └───────────────────────────── Host (хост)
│      │  └────────────────────────────────────────── Authority
│      └───────────────────────────────────────────── Scheme (протокол)
```

Смотри полную документацию: [URI, URL и URN](number1/docs/uri-url.md)

---

### REST (Representational State Transfer)

REST — это архитектурный стиль для разработки веб-сервисов, который использует стандартные HTTP методы для взаимодействия с ресурсами.

#### HTTP Методы

| Метод   | Описание | Пример |
|---------|---------|--------|
| GET     | Получение данных с сервера | `GET /api/users` |
| POST    | Создание нового ресурса | `POST /api/users` |
| PUT     | Полное обновление ресурса | `PUT /api/users/1` |
| PATCH   | Частичное обновление ресурса | `PATCH /api/users/1` |
| DELETE  | Удаление ресурса | `DELETE /api/users/1` |
| OPTIONS | Получение информации о методах | `OPTIONS /api/users` |

#### Принципы REST

1. Идентификация ресурсов через URL-адреса
   ```
   GET /api/users       — получить всех пользователей
   GET /api/users/1     — получить пользователя с ID 1
   POST /api/users      — создать нового пользователя
   ```

2. Использование стандартных HTTP методов

3. Отсутствие состояния на сервере (stateless)

4. Использование JSON или XML для обмена данными

5. Поддержка кэширования

6. Расширяемость API

Смотри полную документацию: [REST](number1/docs/REST.md)

---

### DRY (Don't Repeat Yourself)

Принцип: информация не должна повторяться в коде. Вынеси её в одно место и переиспользуй.

Плохо (повторение кода):
```javascript
function validateEmail(email) {
  if (!email.includes('@')) return false;
  if (!email.includes('.')) return false;
  return true;
}

function validatePhone(phone) {
  if (!phone.includes('-')) return false;
  if (!phone.includes('+')) return false;
  return true;
}
```

Хорошо (DRY):
```javascript
function validateField(value, patterns) {
  return patterns.every(pattern => value.includes(pattern));
}

function validateEmail(email) {
  return validateField(email, ['@', '.']);
}

function validatePhone(phone) {
  return validateField(phone, ['-', '+']);
}
```

---

### KISS (Keep It Simple, Stupid)

Принцип: создавай простые и понятные решения, избегая излишней сложности.

Плохо (сложный код):
```javascript
function calculateTotalPrice(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    if (items[i].price > 0) {
      total += items[i].price * items[i].quantity;
    }
  }
  return total;
}
```

Хорошо (KISS):
```javascript
function calculateTotalPrice(items) {
  return items
    .filter(item => item.price > 0)
    .reduce((total, item) => total + item.price * item.quantity, 0);
}
```

---

### SOLID

SOLID — набор из пяти принципов для создания гибких и поддерживаемых систем:

1. **S** — Single Responsibility (Одна ответственность)
   Каждый класс должен иметь только одну причину для изменения

2. **O** — Open/Closed (Открыто/Закрыто)
   Открыты для расширения, закрыты для модификации

3. **L** — Liskov Substitution (Подстановка Лисков)
   Подклассы должны быть взаимозаменяемы с базовыми классами

4. **I** — Interface Segregation (Разделение интерфейса)
   Клиенты не должны зависеть от методов, которые они не используют

5. **D** — Dependency Inversion (Инверсия зависимостей)
   Зависи от абстракций, а не от конкретных реализаций

Смотри полную документацию: [SOLID](number1/docs/solid.md)

---

## JavaScript

### DOM (Document Object Model)

**DOM** — это объектная модель документа, которая представляет структуру HTML или XML документа в виде дерева объектов.

```javascript
// Получение элемента
const element = document.getElementById('myId');

// Изменение содержимого
element.textContent = 'Новый текст';

// Добавление класса
element.classList.add('active');

// Слушание события
element.addEventListener('click', () => {
  console.log('Клик!');
});
```

---

### ООП (Object Oriented Programming)

**ООП** — парадигма программирования, основанная на объектах, которые объединяют данные и методы.

```javascript
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  greet() {
    console.log(`Привет, я ${this.name}`);
  }
}

const user = new User('Иван', 'ivan@example.com');
user.greet(); // "Привет, я Иван"
```

---

### Замыкания (Closures)

**Замыкания** — функция, которая имеет доступ к переменным из своей внешней функции даже после того, как внешняя функция завершила выполнение.

```javascript
function createCounter() {
  let count = 0; // Приватная переменная

  return function increment() {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

Смотри полную документацию: [Замыкания](number1/docs/closures.md)

---

### Promise, Fetch и Async/Await

**Promise** — объект, который представляет результат асинхронной операции (ожидание, успех или ошибка).

**Fetch** — встроенная функция для HTTP запросов, которая возвращает Promise.

**Async/Await** — современный синтаксис для работы с Promise, делающий асинхронный код похожим на синхронный.

```javascript
// С Promise (then/catch)
fetch('/api/users')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.log('Ошибка:', error));

// С async/await (современный способ)
async function loadUsers() {
  try {
    const response = await fetch('/api/users');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log('Ошибка:', error);
  }
}

loadUsers();
```

Смотри полную документацию: [Асинхронность в JavaScript](number1/docs/async.md)

---

### Микро- и Макротаски

**Микротаски** — выполняются после текущей операции и перед следующей макротаской
- Примеры: Promise callbacks, queueMicrotask(), MutationObserver

**Макротаски** — выполняются после микротасок
- Примеры: setTimeout, setInterval, события

```
Порядок выполнения:
1. Синхронный код
2. Микротаски (Promise, queueMicrotask)
3. Макротаски (setTimeout, события)
4. Новый цикл

Пример:
console.log('1. Start');              // Синхронный код

setTimeout(() => {
  console.log('4. setTimeout');        // Макротаска
}, 0);

Promise.resolve()
  .then(() => {
    console.log('2. Promise');         // Микротаска
  });

console.log('3. End');                // Синхронный код

// Результат:
// 1. Start
// 3. End
// 2. Promise
// 4. setTimeout
```

Смотри полную документацию: [Микро- и макротаски](number1/docs/microtasks-macrotasks.md)

---

## Локальная документация

Подробная документация по всем темам находится в папке `number1/docs/`:

| Файл | Описание |
|------|---------|
| [components.md](number1/docs/components.md) | Компоненты и Props в React |
| [state.md](number1/docs/state.md) | State (состояние) в React |
| [use-effect.md](number1/docs/use-effect.md) | useEffect Hook |
| [use-reducer.md](number1/docs/use-reducer.md) | useReducer Hook |
| [async.md](number1/docs/async.md) | Асинхронность (Promise, Fetch, async/await) |
| [closures.md](number1/docs/closures.md) | Замыкания в JavaScript |
| [oop.md](number1/docs/oop.md) | ООП в JavaScript |
| [dom.md](number1/docs/dom.md) | Работа с DOM |
| [virtual-dom.md](number1/docs/virtual-dom.md) | Virtual DOM в React |
| [uri-url.md](number1/docs/uri-url.md) | URI, URL и URN |
| [REST.md](number1/docs/REST.md) | REST API |
| [solid.md](number1/docs/solid.md) | SOLID принципы |
| [microtasks-macrotasks.md](number1/docs/microtasks-macrotasks.md) | Микро- и макротаски |

---

## Внешние ресурсы

### React Документация

- **[React Oficial Docs](https://react.dev)** — официальная документация React
- **[React на Doka.Guide](https://doka.guide/react/)** — подробный гайд на русском
- **[Хуки React на Doka.Guide](https://doka.guide/react/hooks/)** — все встроенные хуки
- **[useState на Doka.Guide](https://doka.guide/react/use-state/)** — детально о useState
- **[useEffect на Doka.Guide](https://doka.guide/react/use-effect/)** — детально о useEffect

### JavaScript

- **[MDN Web Docs](https://developer.mozilla.org/ru/)** — полный справочник JavaScript
- **[JavaScript.ru](https://learn.javascript.ru/)** — популярный учебник на русском
- **[Doka.Guide JavaScript](https://doka.guide/js/)** — гайды по JS на русском
- **[DOM на MDN](https://developer.mozilla.org/ru/docs/Web/API/Document_Object_Model)** — документация по DOM

### Web-разработка

- **[Doka.Guide Web](https://doka.guide/web/)** — веб-разработка на русском
- **[HTTP методы на Doka.Guide](https://doka.guide/http/methods/)** — подробно о HTTP
- **[REST на Doka.Guide](https://doka.guide/api/rest/)** — REST API архитектура
- **[Fetch API на MDN](https://developer.mozilla.org/ru/docs/Web/API/Fetch_API)** — работа с Fetch

### Инструменты и утилиты

- **[Can I Use](https://caniuse.com)** — поддержка браузерами веб-функций
- **[JSON Formatter](https://jsonformatter.org)** — валидация и форматирование JSON
- **[Regular Expressions](https://regex101.com)** — тестирование регулярных выражений
- **[DevTools Chrome](https://developer.chrome.com/docs/devtools/)** — документация DevTools

---

## Быстрые ссылки

- **React Hooks**: useState, useEffect, useReducer и другие встроенные хуки
- **REST API**: примеры запросов, методы HTTP, структура URLs
- **JavaScript**: асинхронность, замыкания, ООП, работа с DOM
- **Принципы кода**: SOLID, DRY, KISS

---

## Советы для обучения

1. Прочитай локальную документацию в папке `number1/docs/`
2. Посмотри примеры кода для каждой темы
3. Практикуйся с кодом — создавай собственные проекты
4. Используй React DevTools для отладки
5. Изучай примеры на Doka.Guide и MDN
6. Экспериментируй в браузерной консоли
7. Читай официальную документацию React

---

**Успехов в обучении React и JavaScript! 🚀**
