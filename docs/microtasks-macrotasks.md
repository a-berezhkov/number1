# Микротаски и Макротаски в JavaScript

## Что такое Event Loop?

**Event Loop** (цикл событий) — это основной механизм JavaScript, который управляет выполнением кода, обработкой событий и асинхронными операциями.

**Три компонента:**
1. **Call Stack** (стек вызовов) — где выполняется синхронный код
2. **Microtask Queue** (очередь микротасков) — для микротасков
3. **Macrotask Queue** (очередь макротасков) — для макротасков

---

## Микротаски (Microtasks)

**Микротаски** — это небольшие асинхронные операции высокого приоритета, которые выполняются сразу после текущей функции и перед макротасками.

### Источники микротасков:

| Источник | Описание |
|----------|---------|
| **Promise.then()** | Callback функция в .then(), .catch(), .finally() |
| **MutationObserver** | Наблюдение за изменениями DOM |
| **queueMicrotask()** | Явное добавление в очередь микротасков |
| **Object.observe()** | Отслеживание изменений объектов (deprecated) |
| **async/await** | После await выполняется как микротаск |
| **Process.nextTick()** | В Node.js (выше приоритета) |

### Пример 1: Простой микротаск

```javascript
console.log('1. Начало');

Promise.resolve()
  .then(() => {
    console.log('2. Микротаск (Promise)');
  });

console.log('3. Конец');

// Результат:
// 1. Начало
// 3. Конец
// 2. Микротаск (Promise)
```

**Объяснение:**
1. Синхронный код выполняется первым (1 и 3)
2. Когда стек вызовов пуст, Event Loop проверяет очередь микротасков
3. Выполняется микротаск из Promise (2)

---

### Пример 2: Множественные микротаски

```javascript
console.log('Start');

Promise.resolve()
  .then(() => console.log('Microtask 1'));

queueMicrotask(() => console.log('Microtask 2'));

Promise.resolve()
  .then(() => console.log('Microtask 3'));

console.log('End');

// Результат:
// Start
// End
// Microtask 1
// Microtask 2
// Microtask 3
```

**Объяснение:**
- Все микротаски выполняются в порядке добавления
- Но только после того как стек вызовов опустеет

---

### Пример 3: Цепочка Promise

```javascript
Promise.resolve()
  .then(() => {
    console.log('Promise 1');
    return 'value';
  })
  .then((value) => {
    console.log('Promise 2:', value);
  });

// Результат:
// Promise 1
// Promise 2: value
```

---

## Макротаски (Macrotasks)

**Макротаски** — это крупные асинхронные операции меньшего приоритета, которые выполняются после микротасков.

### Источники макротасков:

| Источник | Описание |
|----------|---------|
| **setTimeout()** | Задержка выполнения |
| **setInterval()** | Повторное выполнение |
| **setImmediate()** | В Node.js (после I/O) |
| **requestAnimationFrame()** | Перед перерисовкой экрана |
| **I/O операции** | Чтение/запись файлов, сетевые запросы |
| **UI события** | Клик мыши, ввод клавиатуры |
| **fetch()** | Завершение сетевого запроса (обработка результата) |

### Пример 1: Простой макротаск

```javascript
console.log('1. Start');

setTimeout(() => {
  console.log('2. Macrotask (setTimeout)');
}, 0);

console.log('3. End');

// Результат:
// 1. Start
// 3. End
// 2. Macrotask (setTimeout)
```

**Объяснение:**
- setTimeout добавляет callback в очередь макротасков
- Даже с 0 задержкой макротаск выполняется после синхронного кода

---

### Пример 2: setTimeout vs Promise

```javascript
console.log('Start');

setTimeout(() => {
  console.log('setTimeout');
}, 0);

Promise.resolve()
  .then(() => {
    console.log('Promise');
  });

console.log('End');

// Результат:
// Start
// End
// Promise (микротаск выполнился первым!)
// setTimeout (макротаск выполнился вторым)
```

---

## Порядок выполнения: полная схема

```
┌──────────────────────────────────────────────────────────────┐
│                      EVENT LOOP                              │
└──────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  1. Выполнить синхронный код             │
│     (Call Stack)                         │
└─────────────────────────────────────────┘
              ↓
   Stack пуст?
     ↙      ↘
   Нет      Да
    │        │
    └────────┴──────────────┐
                            ↓
              ┌─────────────────────────────────────────┐
              │  2. Выполнить ВСЕ микротаски            │
              │     - Promise.then()                     │
              │     - queueMicrotask()                   │
              │     - MutationObserver                   │
              │     (Microtask Queue)                    │
              └─────────────────────────────────────────┘
                            ↓
              ┌─────────────────────────────────────────┐
              │  3. Выполнить ОДИН макротаск             │
              │     - setTimeout()                       │
              │     - setInterval()                      │
              │     - requestAnimationFrame()            │
              │     (Macrotask Queue)                    │
              └─────────────────────────────────────────┘
                            ↓
              ┌─────────────────────────────────────────┐
              │  4. Вернуться к микротаскам             │
              │     (если они появились)                 │
              └─────────────────────────────────────────┘
                            ↓
                    Есть еще макротаски?
                      ↙      ↘
                    Да        Нет → Конец
                    │
                    └─────── Вернуться к шагу 3
```

---

## Пример: Полный цикл выполнения

```javascript
console.log('1. Script start');

setTimeout(() => {
  console.log('2. setTimeout 1');
}, 0);

Promise.resolve()
  .then(() => {
    console.log('3. Promise 1');
    setTimeout(() => {
      console.log('4. setTimeout inside Promise');
    }, 0);
  })
  .then(() => {
    console.log('5. Promise 2');
  });

setTimeout(() => {
  console.log('6. setTimeout 2');
}, 0);

console.log('7. Script end');

// Результат:
// 1. Script start
// 7. Script end
// 3. Promise 1
// 5. Promise 2
// 2. setTimeout 1
// 6. setTimeout 2
// 4. setTimeout inside Promise
```

**Пошаговое объяснение:**

```
Шаг 1: Выполнить синхронный код
  ✓ console.log('1. Script start')
  ✓ setTimeout добавлен в macrotask queue
  ✓ Promise.then() добавлен в microtask queue
  ✓ setTimeout добавлен в macrotask queue
  ✓ console.log('7. Script end')

Шаг 2: Выполнить микротаски
  ✓ console.log('3. Promise 1')
    └─ setTimeout добавлен в macrotask queue
  ✓ console.log('5. Promise 2')

Шаг 3: Выполнить первый макротаск
  ✓ console.log('2. setTimeout 1')

Шаг 4: Проверить микротаски (их нет)

Шаг 5: Выполнить второй макротаск
  ✓ console.log('6. setTimeout 2')

Шаг 6: Выполнить третий макротаск
  ✓ console.log('4. setTimeout inside Promise')
```

---

## Пример: Сложный сценарий с async/await

```javascript
console.log('Start');

async function asyncFunction() {
  console.log('Inside async');
  
  await Promise.resolve();
  
  console.log('After await');
}

asyncFunction();

setTimeout(() => {
  console.log('setTimeout');
}, 0);

console.log('End');

// Результат:
// Start
// Inside async
// End
// After await (выполнится как микротаск!)
// setTimeout
```

**Объяснение:**
- `await` преобразуется в `.then()`, который создает микротаск
- После `await` код выполняется как микротаск

---

## Практический пример 1: Анимация и обновление DOM

```javascript
// Плохо: микротаски могут заблокировать перерисовку
function badExample() {
  document.body.style.background = 'red';
  
  // Это выполнится ДО перерисовки, так как это микротаск
  Promise.resolve().then(() => {
    document.body.style.background = 'blue';
  });
}

// Хорошо: используем requestAnimationFrame для перерисовки
function goodExample() {
  document.body.style.background = 'red';
  
  // Это выполнится ПОСЛЕ перерисовки
  requestAnimationFrame(() => {
    document.body.style.background = 'blue';
  });
}
```

---

## Практический пример 2: Оптимизация производительности

```javascript
// Без оптимизации: каждый Promise создает новый макротаск
function processItems(items) {
  items.forEach(item => {
    setTimeout(() => {
      console.log('Processing:', item);
    }, 0);
  });
}

// С оптимизацией: используем микротаски (быстрее)
function optimizedProcessItems(items) {
  items.forEach(item => {
    queueMicrotask(() => {
      console.log('Processing:', item);
    });
  });
}

// Еще лучше: группируем микротаски
function batchProcessItems(items) {
  Promise.resolve().then(() => {
    items.forEach(item => {
      console.log('Processing:', item);
    });
  });
}
```

---

## Практический пример 3: Отладка порядка выполнения

```javascript
function logExecution(name) {
  console.log(`${name}`);
}

// Узнать когда выполняется код
logExecution('1. Sync');

setTimeout(() => logExecution('2. Macrotask: setTimeout'), 0);
setImmediate(() => logExecution('3. Macrotask: setImmediate'));

Promise.resolve()
  .then(() => logExecution('4. Microtask: Promise.then()'));

queueMicrotask(() => logExecution('5. Microtask: queueMicrotask()'));

requestAnimationFrame(() => logExecution('6. Macrotask: RAF'));

process.nextTick(() => logExecution('7. Process.nextTick() (Node.js)'));

logExecution('8. Sync');

// Результат (Node.js):
// 1. Sync
// 8. Sync
// 7. Process.nextTick()
// 4. Microtask: Promise.then()
// 5. Microtask: queueMicrotask()
// 3. Macrotask: setImmediate
// 2. Macrotask: setTimeout
// 6. Macrotask: RAF (в браузере)
```

---

## Пример: Гонка между Promise и setTimeout

```javascript
// Что выполнится быстрее?

console.time('Promise');
Promise.resolve().then(() => {
  console.timeEnd('Promise');
  console.log('Promise завершился');
});

console.time('setTimeout');
setTimeout(() => {
  console.timeEnd('setTimeout');
  console.log('setTimeout завершился');
}, 0);

// Результат:
// Promise: 0.123ms ← БЫСТРЕЕ (микротаск)
// Promise завершился
// setTimeout: 1.456ms ← МЕДЛЕННЕЕ (макротаск)
// setTimeout завершился
```

---

## Пример: MutationObserver (еще один микротаск)

```javascript
console.log('Start');

const observer = new MutationObserver(() => {
  console.log('MutationObserver triggered (Microtask)');
});

const targetNode = document.body;
observer.observe(targetNode, {
  childList: true,
  subtree: true
});

setTimeout(() => {
  console.log('setTimeout 1');
}, 0);

Promise.resolve().then(() => {
  console.log('Promise');
  targetNode.appendChild(document.createElement('div'));
});

setTimeout(() => {
  console.log('setTimeout 2');
}, 0);

console.log('End');

// Результат:
// Start
// End
// Promise
// MutationObserver triggered (Microtask)
// setTimeout 1
// setTimeout 2
```

---

## Таблица: Микротаски vs Макротаски

| Характеристика | Микротаски | Макротаски |
|----------------|-----------|-----------|
| **Приоритет** | Высокий | Низкий |
| **Когда выполняются** | После микротасков | После микротасков |
| **Примеры** | Promise, MutationObserver | setTimeout, setInterval |
| **Количество за раз** | ВСЕ | ОДИН |
| **Скорость** | Быстрее | Медленнее |
| **Используются для** | Асинхронные операции | Задержанное выполнение |

---

## Правила Event Loop

1. **Выполнить все синхронный код**
   - Обработать весь Call Stack

2. **Выполнить ВСЕ микротаски**
   - Promise.then(), MutationObserver, queueMicrotask()
   - Если микротаск добавил еще микротаски, выполнить их тоже!

3. **Выполнить ОДИН макротаск**
   - setTimeout, setInterval, requestAnimationFrame
   - Только один за раз!

4. **Вернуться к шагу 2**
   - Если в macrotask queue есть еще элементы

---

## Визуализация в браузере

### Сайты для визуализации Event Loop:

1. **Loupe** (лучший визуализатор)
   - https://latentflip.com/loupe
   - Вводишь код, видишь как работает Event Loop
   - Показывает Call Stack, Microtask Queue, Macrotask Queue
   - Идеально для обучения

2. **JavaScript Visualizer**
   - https://www.jsv9000.app/
   - Пошаговая визуализация выполнения
   - Показывает состояние переменных

3. **Observable (Notebook)** 
   - https://observablehq.com/@jashkenas/event-loop
   - Интерактивные примеры Event Loop

4. **MDN Event Loop** (документация)
   - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop
   - Полная информация с примерами

5. **Philip Roberts - What the heck is the event loop anyway?**
   - https://www.youtube.com/watch?v=8aGhZQkoFbQ
   - Лучший видео-курс про Event Loop

---

## Лучшие практики

**ДЕЛАЙ:**
- Используй Promise для быстрого асинхронного кода
- Используй setTimeout для задержанного выполнения
- Группируй много операций в один микротаск
- Тестируй порядок выполнения с console.log
- Используй requestAnimationFrame для анимаций

**НЕ ДЕЛАЙ:**
- Не полагайся на то что setTimeout(0) выполнится сразу
- Не блокируй Event Loop долгими операциями
- Не создавай много setTimeout в цикле
- Не забывай про микротаски при оптимизации
- Не используй Promise если нужна настоящая задержка

---

## Полный пример: REST API запрос

```javascript
console.log('1. Request start');

// setTimeout добавляет макротаск
setTimeout(() => {
  console.log('2. Timeout for retry logic');
}, 1000);

// Fetch запрос (макротаск)
fetch('https://api.example.com/data')
  .then(response => response.json())  // Микротаск
  .then(data => {
    console.log('3. Data received:', data);
    
    // Микротаск внутри микротаска
    Promise.resolve().then(() => {
      console.log('4. Data processing');
    });
  })
  .catch(error => {
    console.error('5. Error:', error);
  });

console.log('6. Request queued');

// Результат порядка:
// 1. Request start
// 6. Request queued
// 3. Data received: {...}
// 4. Data processing
// 2. Timeout for retry logic
```

---

## Выводы

| Концепция | Описание |
|-----------|---------|
| **Event Loop** | Механизм управления асинхронным кодом |
| **Call Stack** | Стек синхронного кода |
| **Microtask Queue** | Очередь высокого приоритета (Promise, MutationObserver) |
| **Macrotask Queue** | Очередь низкого приоритета (setTimeout, setInterval) |
| **Порядок** | Sync → All Microtasks → One Macrotask → Repeat |
| **Приоритет** | Sync > Microtasks > Macrotasks |

**Понимание Event Loop критично для написания эффективного асинхронного JavaScript кода!**

---

## Шпаргалка: Что в какой очереди?

### Microtask Queue (выполняются ВСЕ)
```javascript
Promise.resolve().then()      // ✓
Promise.reject().catch()      // ✓
Promise.finally()             // ✓
queueMicrotask()              // ✓
MutationObserver              // ✓
process.nextTick() (Node.js)  // ✓ (выше приоритета)
```

### Macrotask Queue (выполняется ОДИН)
```javascript
setTimeout()                  // ✓
setInterval()                 // ✓
setImmediate() (Node.js)      // ✓
requestAnimationFrame()       // ✓
I/O операции                  // ✓
UI события (клик, ввод)       // ✓
```

### Синхронный код (Call Stack)
```javascript
console.log()                 // ✓
переменные                    // ✓
функции                       // ✓
циклы                         // ✓
условия                       // ✓
```
