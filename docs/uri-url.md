# URI, URL и URN - Полное руководство

## Иерархия: URI, URL, URN

Представь себе три концентрических круга:

```
┌─────────────────────────────────────────────┐
│              URI                            │
│  (Универсальный идентификатор)              │
│                                             │
│  ┌────────────────────────────────────────┐ │
│  │          URL                           │ │
│  │  (Адрес в интернете)                   │ │
│  └────────────────────────────────────────┘ │
│                                             │
│  ┌────────────────────────────────────────┐ │
│  │          URN                           │ │
│  │  (Имя ресурса)                         │ │
│  └────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

**URI** — это самый широкий концепт. **URL** и **URN** — это два типа URI.

---

## URI - Универсальный идентификатор ресурса

**URI (Uniform Resource Identifier)** — это строка, которая идентифицирует ресурс.

### Общий синтаксис URI

```
scheme://authority/path?query#fragment
  |        |        |      |      |
  |        |        |      |      +-- Якорь (фрагмент)
  |        |        |      +--------- Параметры запроса
  |        |        +---------------- Путь к ресурсу
  |        +------------------------- Хост и порт
  +------------------------------- Схема/протокол
```

### Компоненты URI

| Компонент | Пример | Описание |
|-----------|--------|---------|
| Scheme | http, https, ftp | Протокол для доступа к ресурсу |
| Authority | example.com:8080 | Адрес сервера и порт |
| Path | /users/123 | Путь к ресурсу на сервере |
| Query | ?name=John&age=30 | Параметры запроса |
| Fragment | #section | Якорь (не отправляется на сервер) |

---

## URL - Адрес ресурса (локация)

**URL (Uniform Resource Locator)** — это подтип URI, который показывает точное местоположение ресурса в интернете и как его достать.

**URL = Как туда попасть + Что это**

### Анатомия URL

Разберем URL на части:

```
https://www.google.com:443/search?q=javascript&hl=en#top
│      │                 │        │                │
│      │                 │        │                └── Fragment (якорь)
│      │                 │        └────────────────── Query String (параметры)
│      │                 └────────────────────────── Path (путь)
│      └───────────────────────────────────────────── Authority (хост:порт)
└──────────────────────────────────────────────────── Scheme (протокол)
```

### Детальный разбор компонентов URL

#### 1. Scheme (Схема/Протокол)

```
https://example.com
^^^^^^
Это схема
```

Основные схемы:
- **http** — незащищённое соединение
- **https** — защищённое соединение (с шифрованием)
- **ftp** — передача файлов
- **file** — локальный файл
- **ws** — WebSocket (для реал-тайм)

Примеры:
```
https://github.com/user/repo
http://example.com
ftp://files.example.com/document.pdf
file:///Users/andrei/Desktop/index.html
ws://socket.example.com
```

---

#### 2. Authority (Полномочия)

Состоит из трёх частей:

```
https://user:password@example.com:8080
        │    │        │            │
        │    │        │            └── Port (порт)
        │    │        └───────────── Host (хост)
        │    └────────────────────── Password (пароль)
        └─────────────────────────── User (пользователь)
```

**Host** — доменное имя или IP адрес:
```
example.com
192.168.1.1
localhost
www.google.com
```

**Port** — номер порта (опционально):
```
example.com:8080  - явный порт 8080
example.com       - стандартный порт (80 для http, 443 для https)
```

**User и Password** (редко используются):
```
https://admin:password123@example.com
```

Примеры полного Authority:
```
example.com
www.google.com:8080
user:pass@example.com:3000
```

---

#### 3. Path (Путь)

Путь к ресурсу на сервере:

```
https://example.com/users/123/profile
                     │
                     └── Path: /users/123/profile
```

Примеры путей:
```
https://github.com/user/repo                    Path: /user/repo
https://google.com/search                       Path: /search
https://amazon.com/products/electronics/phones  Path: /products/electronics/phones
```

---

#### 4. Query String (Строка запроса)

Параметры для сервера (начинаются с `?`):

```
https://google.com/search?q=javascript&lang=en
                        │
                        └── Query String
```

Структура параметров:
```
?name=value&name2=value2&name3=value3
  │    │     │     │      │     │
  │    │     │     │      │     └── Значение 3
  │    │     │     │      └────── Имя параметра 3
  │    │     │     └────────────── Значение 2
  │    │     └────────────────── Имя параметра 2
  │    └───────────────────────── Значение 1
  └──────────────────────────── Имя параметра 1
```

Примеры Query String:
```
?q=javascript                       Один параметр
?q=javascript&lang=ru              Два параметра
?id=123&name=John&age=30           Три параметра
?search=Hello World                Значение с пробелом (кодируется как %20)
```

Полные примеры URL с query:
```
https://google.com/search?q=javascript
https://amazon.com/products?category=electronics&sort=price&order=asc
https://youtube.com/results?search_query=React+tutorial
```

---

#### 5. Fragment (Якорь)

Якорь указывает на конкретную часть страницы (начинается с `#`):

```
https://wikipedia.org/wiki/JavaScript#History
                                      │
                                      └── Fragment
```

**Важно:** Fragment НЕ отправляется на сервер!

Примеры Fragment:
```
https://github.com/react/react#readme
https://docs.example.com/api#methods
https://blog.example.com/article#comments
```

Использование в HTML:
```html
<!-- Якорь на странице -->
<section id="pricing">
  <h2>Цены</h2>
</section>

<!-- Ссылка на якорь -->
<a href="https://example.com/page#pricing">Перейти к цeнам</a>
```

---

## Примеры разбора реальных URL

### Пример 1: GitHub репозиторий

```
https://github.com:443/facebook/react/blob/main/README.md?tab=readme-ov-file#description
│       │             │       │     │   │   │             │                │
│       │             │       │     │   │   │             │                └── Fragment: description
│       │             │       │     │   │   │             └── Query: tab=readme-ov-file
│       │             │       │     │   │   └── Path: /blob/main/README.md
│       │             │       │     │   └── Authority path: /facebook/react
│       │             │       │     └── Host: github.com
│       │             │       └── Port: 443 (HTTPS стандартный)
│       │             └── Scheme: https
└───────────────────── Full URL
```

**Разбор по компонентам:**
- Scheme: `https`
- Host: `github.com`
- Port: `443` (по умолчанию для https)
- Path: `/facebook/react/blob/main/README.md`
- Query: `tab=readme-ov-file`
- Fragment: `description`

---

### Пример 2: YouTube поиск

```
https://www.youtube.com/results?search_query=React+tutorial&sp=EgIQAQ%253D%253D
│      │                 │       │                │             │
│      │                 │       │                │             └── Параметр 2 (кодированный)
│      │                 │       │                └── Параметр 1
│      │                 │       └── Query String начинается
│      │                 └── Path
│      └── Host
└── Scheme
```

**Разбор:**
- Scheme: `https`
- Host: `www.youtube.com`
- Port: `443` (неявный)
- Path: `/results`
- Query: `search_query=React+tutorial&sp=EgIQAQ%253D%253D`
- Fragment: нет

---

### Пример 3: REST API запрос

```
https://api.example.com:8080/users/123/posts?page=2&limit=10#section
│      │   │              │   │      │   │    │  │   │      │      │
│      │   │              │   │      │   │    │  │   │      │      └── Fragment
│      │   │              │   │      │   │    │  │   └────────── Значение limit
│      │   │              │   │      │   │    │  └────────────── Имя параметра
│      │   │              │   │      │   │    └───────────────── Query параметры
│      │   │              │   │      │   └────────────────────── Ресурс (посты)
│      │   │              │   │      └───────────────────────── ID пользователя
│      │   │              │   └────────────────────────────── Путь к ресурсу
│      │   │              └────────────────────────────────── Порт
│      │   └───────────────────────────────────────────────── Поддомен
│      └─────────────────────────────────────────────────────── Scheme
```

**Разбор:**
- Scheme: `https`
- Host: `api.example.com`
- Port: `8080`
- Path: `/users/123/posts`
- Query: `page=2&limit=10`
- Fragment: `section`

---

## URN - Имя ресурса

**URN (Uniform Resource Name)** — это идентификатор ресурса по имени (не по локации).

**URN = Что это (не где это)**

### Синтаксис URN

```
urn:namespace:specific-id
 │   │         │
 │   │         └── Специфичный идентификатор
 │   └──────────── Пространство имён
 └──────────────── Схема (всегда "urn")
```

### Примеры URN

```
urn:isbn:0451450523              Книга по ISBN
urn:iec:60061-1:20020529          Стандарт IEC
urn:nbn:de:gnd:1234567-8          Немецкий библиотечный номер
```

### Различие URL и URN

| URL | URN |
|-----|-----|
| Показывает ГДЕ ресурс | Показывает ЧТО это |
| Может изменяться | Постоянный идентификатор |
| `https://example.com/book/123` | `urn:isbn:0451450523` |
| Пример: адрес дома | Пример: паспортный номер |

---

## Практические примеры URL в коде

### JavaScript - Работа с URL

```javascript
// Парсинг URL
const url = new URL('https://example.com:8080/users/123?name=John&age=30#profile');

console.log(url.protocol);     // "https:"
console.log(url.hostname);     // "example.com"
console.log(url.port);         // "8080"
console.log(url.pathname);     // "/users/123"
console.log(url.search);       // "?name=John&age=30"
console.log(url.hash);         // "#profile"

// Доступ к параметрам
console.log(url.searchParams.get('name'));  // "John"
console.log(url.searchParams.get('age'));   // "30"

// Создание URL
const newUrl = new URL('https://api.example.com');
newUrl.pathname = '/users';
newUrl.searchParams.append('page', '1');
newUrl.searchParams.append('limit', '10');
console.log(newUrl.toString()); // "https://api.example.com/users?page=1&limit=10"
```

---

### React - Работа с URL параметрами

```javascript
import { useSearchParams } from 'react-router-dom';

function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const query = searchParams.get('q');
  const page = searchParams.get('page') || '1';

  // URL: /search?q=javascript&page=2
  
  return (
    <div>
      <p>Ищешь: {query}</p>
      <p>Страница: {page}</p>
      
      <button onClick={() => setSearchParams({ q: query, page: '3' })}>
        На страницу 3
      </button>
    </div>
  );
}
```

---

### Fetch API - Построение URL с параметрами

```javascript
// Способ 1: Вручную
const baseUrl = 'https://api.example.com/users';
const params = new URLSearchParams({
  page: '1',
  limit: '10',
  sort: 'name'
});
const fullUrl = `${baseUrl}?${params}`;

fetch(fullUrl)
  .then(res => res.json())
  .then(data => console.log(data));

// Способ 2: Используя URL объект
const url = new URL('https://api.example.com/users');
url.searchParams.set('page', '1');
url.searchParams.set('limit', '10');
url.searchParams.set('sort', 'name');

fetch(url)
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## Кодирование в URL

Некоторые символы не разрешены в URL и должны быть закодированы:

```javascript
// Пробел кодируется как %20 или +
"hello world" → "hello%20world" или "hello+world"

// Символы кодируются в ASCII шестнадцатеричном формате
"@" → "%40"
"&" → "%26"
"=" → "%3D"
"#" → "%23"
"?" → "%3F"
```

Пример:
```javascript
const text = 'hello world & coding';
const encoded = encodeURIComponent(text);
console.log(encoded); // "hello%20world%20%26%20coding"

const url = `https://google.com/search?q=${encoded}`;
// "https://google.com/search?q=hello%20world%20%26%20coding"

const decoded = decodeURIComponent(encoded);
console.log(decoded); // "hello world & coding"
```

---

## Правила для URL

### ДЕЛАЙ:
1. Используй HTTPS вместо HTTP
2. Делай URL короче и понятнее
3. Используй строчные буквы в URL
4. Правильно кодируй специальные символы
5. Используй понятные имена ресурсов (RESTful)

### НЕ ДЕЛАЙ:
1. Не передавай чувствительные данные в query параметрах
2. Не используй пробелы в URL (кодируй их)
3. Не делай URL слишком длинным
4. Не включай версию в fragment (#)
5. Не используй символы, которые требуют кодирования

---

## Выводы

| Концепция | Что это | Пример |
|-----------|---------|--------|
| **URI** | Идентификатор ресурса (широкий) | urn:isbn:123, https://example.com |
| **URL** | Адрес ресурса в сети | https://github.com/user/repo |
| **URN** | Имя ресурса (не адрес) | urn:isbn:0451450523 |

**Запомни:**
- **URL** = Как туда попасть (путь и схема)
- **URN** = Что это (имя и пространство имён)
- **URI** = Объединение URL и URN

**В вебе чаще всего встречаются URL! URL состоит из: схемы, хоста, порта, пути, параметров и якоря.**
