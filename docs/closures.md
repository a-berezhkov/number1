# Замыкания (Closures) в JavaScript

## Что такое замыкание?

Замыкание (Closure) — это функция, которая имеет доступ к переменным из области видимости своей родительской функции, даже после того как родительская функция завершила свое выполнение.

Другими словами, замыкание позволяет функции "запомнить" переменные из внешней области видимости.

---

## Как работают замыкания?

```javascript
function outer() {
  const message = 'Привет'; // Переменная внешней функции

  function inner() {
    console.log(message); // inner имеет доступ к message
  }

  return inner;
}

const myFunc = outer();
myFunc(); // Привет
```

Когда `outer()` возвращает `inner`, функция `inner` "запоминает" переменную `message`, хотя `outer()` уже завершила работу.

---

## Простые примеры замыканий

### Пример 1: Простой счетчик

```javascript
function createCounter() {
  let count = 0;

  return function() {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

**Объяснение:** Функция `createCounter` создает локальную переменную `count`. Возвращаемая функция имеет доступ к `count` и может изменять ее каждый раз при вызове.

---

### Пример 2: Создание приватных переменных

```javascript
function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit: function(amount) {
      balance += amount;
      return balance;
    },
    withdraw: function(amount) {
      balance -= amount;
      return balance;
    },
    getBalance: function() {
      return balance;
    }
  };
}

const account = createBankAccount(1000);
console.log(account.getBalance()); // 1000
console.log(account.deposit(500)); // 1500
console.log(account.withdraw(200)); // 1300
console.log(account.balance); // undefined (приватная переменная)
```

**Объяснение:** Переменная `balance` полностью скрыта и недоступна извне. Доступ к ней возможен только через методы `deposit`, `withdraw` и `getBalance`.

---

### Пример 3: Функция-множитель

```javascript
function multiply(x) {
  return function(y) {
    return x * y;
  };
}

const double = multiply(2);
const triple = multiply(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

**Объяснение:** Каждое замыкание запоминает свое значение `x`. `double` запомнила 2, `triple` запомнила 3.

---

### Пример 4: Создание функций с префиксом

```javascript
function createGreeter(greeting) {
  return function(name) {
    return `${greeting}, ${name}!`;
  };
}

const sayHello = createGreeter('Привет');
const sayGoodbye = createGreeter('До свидания');

console.log(sayHello('Иван')); // Привет, Иван!
console.log(sayGoodbye('Мария')); // До свидания, Мария!
```

---

### Пример 5: Замыкание в цикле

```javascript
// ❌ Проблема: все функции ссылаются на одну переменную
const functions = [];
for (var i = 0; i < 3; i++) {
  functions.push(function() {
    console.log(i);
  });
}

functions[0](); // 3
functions[1](); // 3
functions[2](); // 3

// ✅ Решение 1: использовать IIFE (Immediately Invoked Function Expression)
const functions2 = [];
for (var i = 0; i < 3; i++) {
  functions2.push(
    (function(j) {
      return function() {
        console.log(j);
      };
    })(i)
  );
}

functions2[0](); // 0
functions2[1](); // 1
functions2[2](); // 2

// ✅ Решение 2: использовать let (более простое)
const functions3 = [];
for (let i = 0; i < 3; i++) {
  functions3.push(function() {
    console.log(i);
  });
}

functions3[0](); // 0
functions3[1](); // 1
functions3[2](); // 2
```

---

### Пример 6: Кэширование результатов (Мемоизация)

```javascript
function createMemoizedAdder(x) {
  const results = {};

  return function(y) {
    if (results[y] === undefined) {
      results[y] = x + y;
      console.log(`Вычислено: ${x} + ${y} = ${results[y]}`);
    } else {
      console.log(`Получено из кэша: ${x} + ${y} = ${results[y]}`);
    }
    return results[y];
  };
}

const add5 = createMemoizedAdder(5);
console.log(add5(3)); // Вычислено: 5 + 3 = 8
console.log(add5(3)); // Получено из кэша: 5 + 3 = 8
console.log(add5(7)); // Вычислено: 5 + 7 = 12
```

---

## Сложные примеры замыканий

### Пример 7: Конфигурируемый фильтр (Currying)

```javascript
function createFilter(property, value) {
  return function(item) {
    return item[property] === value;
  };
}

const users = [
  { name: 'Алиса', role: 'admin' },
  { name: 'Боб', role: 'user' },
  { name: 'Чарли', role: 'admin' }
];

const isAdmin = createFilter('role', 'admin');
const admins = users.filter(isAdmin);

console.log(admins);
// [
//   { name: 'Алиса', role: 'admin' },
//   { name: 'Чарли', role: 'admin' }
// ]
```

---

### Пример 8: Система логирования с уровнями

```javascript
function createLogger(level) {
  const levels = { 
    DEBUG: 0, 
    INFO: 1, 
    WARN: 2, 
    ERROR: 3 
  };
  
  const currentLevel = levels[level] || 0;

  return {
    debug: function(message) {
      if (currentLevel <= levels.DEBUG) {
        console.log(`[DEBUG] ${message}`);
      }
    },
    info: function(message) {
      if (currentLevel <= levels.INFO) {
        console.log(`[INFO] ${message}`);
      }
    },
    warn: function(message) {
      if (currentLevel <= levels.WARN) {
        console.log(`[WARN] ${message}`);
      }
    },
    error: function(message) {
      if (currentLevel <= levels.ERROR) {
        console.log(`[ERROR] ${message}`);
      }
    }
  };
}

const logger = createLogger('WARN');
logger.debug('Отладочная информация'); // не выведется
logger.info('Информация'); // не выведется
logger.warn('Предупреждение'); // [WARN] Предупреждение
logger.error('Ошибка'); // [ERROR] Ошибка
```

---

### Пример 9: Создание приватного состояния для объекта

```javascript
function createUser(name, email) {
  // Приватные переменные
  let _password = null;
  let _loginAttempts = 0;
  const MAX_ATTEMPTS = 3;

  // Публичный интерфейс
  return {
    getName: () => name,
    getEmail: () => email,
    
    setPassword: function(password) {
      if (password.length < 8) {
        throw new Error('Пароль должен быть минимум 8 символов');
      }
      _password = password;
      console.log('Пароль установлен');
    },
    
    login: function(password) {
      if (_loginAttempts >= MAX_ATTEMPTS) {
        throw new Error('Слишком много попыток входа. Аккаунт заблокирован');
      }
      
      if (password === _password) {
        _loginAttempts = 0;
        return true;
      } else {
        _loginAttempts++;
        console.log(`Неверный пароль. Попыток осталось: ${MAX_ATTEMPTS - _loginAttempts}`);
        return false;
      }
    },
    
    getAttempts: () => _loginAttempts
  };
}

const user = createUser('Иван', 'ivan@example.com');
user.setPassword('SecurePass123');
user.login('WrongPassword'); // Неверный пароль. Попыток осталось: 2
user.login('SecurePass123'); // true
console.log(user._password); // undefined (приватная)
```

---

### Пример 10: Фабрика функций с состоянием

```javascript
function createEventEmitter() {
  const events = {};

  return {
    on: function(eventName, callback) {
      if (!events[eventName]) {
        events[eventName] = [];
      }
      events[eventName].push(callback);
    },
    
    off: function(eventName, callback) {
      if (events[eventName]) {
        events[eventName] = events[eventName].filter(cb => cb !== callback);
      }
    },
    
    emit: function(eventName, data) {
      if (events[eventName]) {
        events[eventName].forEach(callback => callback(data));
      }
    },
    
    getEventCount: () => Object.keys(events).length
  };
}

const emitter = createEventEmitter();

const onUserLogin = (user) => console.log(`Пользователь ${user} вошел`);
const onUserLogout = (user) => console.log(`Пользователь ${user} вышел`);

emitter.on('login', onUserLogin);
emitter.on('logout', onUserLogout);

emitter.emit('login', 'Алиса'); // Пользователь Алиса вошел
emitter.emit('logout', 'Алиса'); // Пользователь Алиса вышел
```

---

### Пример 11: Декоратор с состоянием (Сложный)

```javascript
function createRateLimiter(maxCalls, timeWindowMs) {
  const calls = [];

  return function(fn) {
    return function(...args) {
      const now = Date.now();
      
      // Удаляем вызовы старше временного окна
      while (calls.length > 0 && calls[0] < now - timeWindowMs) {
        calls.shift();
      }
      
      if (calls.length >= maxCalls) {
        throw new Error(`Превышен лимит: ${maxCalls} вызовов за ${timeWindowMs}ms`);
      }
      
      calls.push(now);
      return fn(...args);
    };
  };
}

const rateLimiter = createRateLimiter(3, 1000); // 3 вызова за 1 секунду

const limitedFunc = rateLimiter(function(message) {
  console.log(`Вызов: ${message}`);
});

limitedFunc('Первый'); // Вызов: Первый
limitedFunc('Второй'); // Вызов: Второй
limitedFunc('Третий'); // Вызов: Третий
// limitedFunc('Четвёртый'); // Ошибка: Превышен лимит
```

---

### Пример 12: Создание приватного состояния с методами (Очень сложный)

```javascript
function createShoppingCart() {
  // Приватное состояние
  const items = [];
  let discount = 0;

  // Приватные методы
  function calculateSubtotal() {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  function validateItem(item) {
    return item.name && item.price > 0 && item.quantity > 0;
  }

  // Публичный интерфейс
  return {
    addItem: function(item) {
      if (!validateItem(item)) {
        throw new Error('Некорректный товар');
      }
      
      const existingItem = items.find(i => i.name === item.name);
      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        items.push({ ...item });
      }
      
      console.log(`${item.name} добавлен в корзину`);
    },
    
    removeItem: function(itemName) {
      const index = items.findIndex(item => item.name === itemName);
      if (index !== -1) {
        items.splice(index, 1);
        console.log(`${itemName} удален из корзины`);
      }
    },
    
    setDiscount: function(percent) {
      if (percent < 0 || percent > 100) {
        throw new Error('Скидка должна быть от 0 до 100%');
      }
      discount = percent;
    },
    
    getSubtotal: calculateSubtotal,
    
    getTotal: function() {
      const subtotal = calculateSubtotal();
      return subtotal * (1 - discount / 100);
    },
    
    getItems: () => [...items],
    
    getItemCount: () => items.reduce((sum, item) => sum + item.quantity, 0),
    
    clear: function() {
      items.length = 0;
      discount = 0;
      console.log('Корзина очищена');
    }
  };
}

const cart = createShoppingCart();
cart.addItem({ name: 'Ноутбук', price: 1000, quantity: 1 });
cart.addItem({ name: 'Мышь', price: 50, quantity: 2 });
console.log('Сумма:', cart.getSubtotal()); // 1100
cart.setDiscount(10);
console.log('К оплате:', cart.getTotal()); // 990
console.log('Товаров:', cart.getItemCount()); // 3
```

---

## Преимущества замыканий

✅ **Инкапсуляция** — создание приватных переменных

✅ **Переиспользуемость** — функции-фабрики для создания похожих функций

✅ **Состояние** — функция может сохранять состояние между вызовами

✅ **Модульность** — чистое разделение логики

✅ **Безопасность** — защита данных от прямого доступа

---

## Часовые ошибки при работе с замыканиями

### ❌ Проблема: утечка памяти

```javascript
function createHeavyObject() {
  const largeArray = new Array(1000000).fill('data');
  
  return function() {
    console.log('Функция все еще имеет доступ к largeArray');
  };
}

const func = createHeavyObject();
// largeArray будет оставаться в памяти, пока существует func
```

### ✅ Решение: очистка ссылок

```javascript
let func = createHeavyObject();
// ... используем func ...
func = null; // Позволяет сборщику мусора освободить память
```

---

## Заключение

Замыкания — это мощный механизм JavaScript, который позволяет:
- Создавать приватные переменные
- Реализовать паттерны проектирования (Module, Factory, Decorator)
- Работать с функциональным программированием
- Создавать чистый и безопасный код

Понимание замыканий критически важно для написания профессионального JavaScript кода!