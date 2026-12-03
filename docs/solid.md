# SOLID: 5 принципов объектно-ориентированного проектирования

## Что такое SOLID?

**SOLID** — это аббревиатура пяти принципов проектирования объектно-ориентированного кода, которые помогают создавать чистый, поддерживаемый и расширяемый код.

| Буква | Принцип | Описание |
|-------|---------|---------|
| **S** | Single Responsibility | Класс должен иметь одну ответственность |
| **O** | Open/Closed | Класс открыт для расширения, закрыт для изменения |
| **L** | Liskov Substitution | Подклассы должны заменять базовые классы |
| **I** | Interface Segregation | Много узких интерфейсов лучше чем один широкий |
| **D** | Dependency Inversion | Зависимости должны быть от абстракций, не от конкретики |

---

## 1. Single Responsibility Principle (SRP)

### Определение

**Класс должен иметь только одну причину для изменения.** Каждый класс должен быть ответствен за одну и только одну функциональность.

### Плохо: Нарушение SRP

```javascript
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  
  // Ответственность 1: Управление данными пользователя
  updateProfile(newName, newEmail) {
    this.name = newName;
    this.email = newEmail;
  }
  
  // Ответственность 2: Сохранение в БД
  saveToDatabase() {
    // Код для сохранения в БД
    console.log(`Сохраняю ${this.name} в БД`);
  }
  
  // Ответственность 3: Отправка email
  sendWelcomeEmail() {
    console.log(`Отправляю email на ${this.email}`);
  }
  
  // Ответственность 4: Логирование
  logActivity(activity) {
    console.log(`${this.name}: ${activity}`);
  }
}
```

**Проблемы:**
- Класс имеет 4 разные ответственности
- Если меняется логика БД, нужно изменять User
- Если меняется логика email, нужно изменять User
- Сложно тестировать

### Хорошо: Соблюдение SRP

```javascript
// Класс отвечает только за данные пользователя
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  
  updateProfile(newName, newEmail) {
    this.name = newName;
    this.email = newEmail;
  }
  
  getName() {
    return this.name;
  }
  
  getEmail() {
    return this.email;
  }
}

// Класс отвечает за сохранение в БД
class UserRepository {
  save(user) {
    console.log(`Сохраняю ${user.getName()} в БД`);
    // Код для сохранения в БД
  }
  
  findById(id) {
    // Код для поиска в БД
  }
}

// Класс отвечает за отправку email
class EmailService {
  sendWelcomeEmail(user) {
    console.log(`Отправляю email на ${user.getEmail()}`);
    // Код для отправки email
  }
  
  sendNotification(user, message) {
    console.log(`Отправляю уведомление: ${message}`);
  }
}

// Класс отвечает за логирование
class Logger {
  log(message) {
    console.log(`[LOG] ${message}`);
  }
  
  error(message) {
    console.error(`[ERROR] ${message}`);
  }
}

// Использование
const user = new User('Иван', 'ivan@example.com');
const userRepository = new UserRepository();
const emailService = new EmailService();
const logger = new Logger();

userRepository.save(user);
emailService.sendWelcomeEmail(user);
logger.log(`Пользователь ${user.getName()} зарегистрирован`);
```

**Преимущества:**
- Каждый класс легко тестировать
- Изменение одной функции не влияет на другие
- Код более читаемый и поддерживаемый
- Классы можно переиспользовать в разных местах

---

## 2. Open/Closed Principle (OCP)

### Определение

**Классы должны быть открыты для расширения, но закрыты для изменения.** Новая функциональность должна добавляться расширением, а не изменением существующего кода.

### Плохо: Нарушение OCP

```javascript
class PaymentProcessor {
  processPayment(payment) {
    if (payment.type === 'credit_card') {
      // Логика обработки кредитной карты
      console.log('Обработка кредитной карты');
      return true;
    } else if (payment.type === 'paypal') {
      // Логика обработки PayPal
      console.log('Обработка PayPal');
      return true;
    } else if (payment.type === 'bitcoin') {
      // Логика обработки Bitcoin
      console.log('Обработка Bitcoin');
      return true;
    }
    return false;
  }
}

// Проблема: каждый раз нужно изменять класс PaymentProcessor
// для добавления нового способа оплаты!
```

### Хорошо: Соблюдение OCP

```javascript
// Базовый интерфейс для всех способов оплаты
class PaymentMethod {
  process(amount) {
    throw new Error('Метод process() должен быть реализован');
  }
  
  validate() {
    throw new Error('Метод validate() должен быть реализован');
  }
}

// Конкретные реализации
class CreditCardPayment extends PaymentMethod {
  constructor(cardNumber, cvv) {
    super();
    this.cardNumber = cardNumber;
    this.cvv = cvv;
  }
  
  validate() {
    return this.cardNumber.length === 16 && this.cvv.length === 3;
  }
  
  process(amount) {
    if (!this.validate()) {
      throw new Error('Неверные данные карты');
    }
    console.log(`Обработка платежа ${amount} на кредитной карте`);
    return true;
  }
}

class PayPalPayment extends PaymentMethod {
  constructor(email) {
    super();
    this.email = email;
  }
  
  validate() {
    return this.email.includes('@');
  }
  
  process(amount) {
    if (!this.validate()) {
      throw new Error('Неверный email');
    }
    console.log(`Обработка платежа ${amount} через PayPal`);
    return true;
  }
}

class BitcoinPayment extends PaymentMethod {
  constructor(address) {
    super();
    this.address = address;
  }
  
  validate() {
    return this.address.length > 0;
  }
  
  process(amount) {
    if (!this.validate()) {
      throw new Error('Неверный адрес Bitcoin');
    }
    console.log(`Обработка платежа ${amount} BTC`);
    return true;
  }
}

// Класс обработки платежей не нужно менять!
class PaymentProcessor {
  processPayment(paymentMethod, amount) {
    // Работает с любым PaymentMethod
    return paymentMethod.process(amount);
  }
}

// Добавляем новый способ оплаты без изменения PaymentProcessor
class ApplePayPayment extends PaymentMethod {
  constructor(token) {
    super();
    this.token = token;
  }
  
  validate() {
    return this.token.length > 0;
  }
  
  process(amount) {
    if (!this.validate()) {
      throw new Error('Неверный токен Apple Pay');
    }
    console.log(`Обработка платежа ${amount} через Apple Pay`);
    return true;
  }
}

// Использование
const processor = new PaymentProcessor();

const creditCard = new CreditCardPayment('1234567890123456', '123');
processor.processPayment(creditCard, 100);

const paypal = new PayPalPayment('user@example.com');
processor.processPayment(paypal, 50);

const bitcoin = new BitcoinPayment('1A1z7agoat...');
processor.processPayment(bitcoin, 0.5);

// Легко добавить Apple Pay без изменения PaymentProcessor
const applePay = new ApplePayPayment('token123');
processor.processPayment(applePay, 75);
```

**Преимущества:**
- Новую функциональность легко добавлять
- Старый код не нужно менять
- Меньше багов в существующем коде
- Код более гибкий и расширяемый

---

## 3. Liskov Substitution Principle (LSP)

### Определение

**Объекты подклассов должны могут заменять объекты базового класса без нарушения работоспособности программы.** Если S является подтипом T, то объекты типа T могут быть заменены объектами типа S без нарушения желаемых свойств программы.

### Плохо: Нарушение LSP

```javascript
class Bird {
  fly() {
    console.log('Птица летает');
  }
  
  getName() {
    return this.constructor.name;
  }
}

class Sparrow extends Bird {
  fly() {
    console.log('Воробей летает');
  }
}

// Проблема: Пингвин не может летать!
class Penguin extends Bird {
  fly() {
    throw new Error('Пингвины не летают!');
  }
}

// Код, который предполагает что все птицы летают
function makeBirdFly(bird) {
  bird.fly(); // Сломается для пингвина!
}

const sparrow = new Sparrow();
const penguin = new Penguin();

makeBirdFly(sparrow); // OK
makeBirdFly(penguin); // Ошибка!
```

### Хорошо: Соблюдение LSP

```javascript
// Базовый класс для всех птиц
class Bird {
  getName() {
    return this.constructor.name;
  }
  
  move() {
    throw new Error('Метод move() должен быть реализован');
  }
}

// Летающие птицы
class FlyingBird extends Bird {
  fly() {
    console.log(`${this.getName()} летает`);
  }
  
  move() {
    this.fly();
  }
}

// Нелетающие птицы
class NonFlyingBird extends Bird {
  walk() {
    console.log(`${this.getName()} ходит`);
  }
  
  move() {
    this.walk();
  }
}

// Конкретные реализации
class Sparrow extends FlyingBird {}

class Penguin extends NonFlyingBird {
  swim() {
    console.log('Пингвин плывет');
  }
  
  move() {
    this.swim();
  }
}

class Eagle extends FlyingBird {}

// Теперь все птицы могут вызывать move() правильно
function makeBirdMove(bird) {
  bird.move(); // Работает для всех птиц!
}

const sparrow = new Sparrow();
const penguin = new Penguin();
const eagle = new Eagle();

makeBirdMove(sparrow); // Воробей летает
makeBirdMove(penguin); // Пингвин плывет
makeBirdMove(eagle);   // Орел летает
```

**Преимущества:**
- Подклассы безопасно заменяют базовый класс
- Код более предсказуемый
- Нет неожиданных ошибок
- Правильная иерархия классов

---

## 4. Interface Segregation Principle (ISP)

### Определение

**Много узких интерфейсов лучше чем один широкий интерфейс.** Клиенты не должны зависеть от методов, которые они не используют.

### Плохо: Нарушение ISP

```javascript
// Один большой интерфейс со всеми методами
class Worker {
  work() {
    throw new Error('Метод work() должен быть реализован');
  }
  
  eat() {
    throw new Error('Метод eat() должен быть реализован');
  }
  
  sleep() {
    throw new Error('Метод sleep() должен быть реализован');
  }
}

// Человеческий работник должен реализовать все методы
class HumanWorker extends Worker {
  work() {
    console.log('Человек работает');
  }
  
  eat() {
    console.log('Человек ест');
  }
  
  sleep() {
    console.log('Человек спит');
  }
}

// Робот-работник должен реализовать eat() и sleep(), но они ему не нужны!
class RobotWorker extends Worker {
  work() {
    console.log('Робот работает 24/7');
  }
  
  eat() {
    throw new Error('Роботу не нужно есть');
  }
  
  sleep() {
    throw new Error('Робот не спит');
  }
}
```

### Хорошо: Соблюдение ISP

```javascript
// Узкие, сфокусированные интерфейсы
class Workable {
  work() {
    throw new Error('Метод work() должен быть реализован');
  }
}

class Eatable {
  eat() {
    throw new Error('Метод eat() должен быть реализован');
  }
}

class Sleepable {
  sleep() {
    throw new Error('Метод sleep() должен быть реализован');
  }
}

// Человеческий работник реализует все интерфейсы которые ему нужны
class HumanWorker extends Workable {
  constructor() {
    super();
    this.eatable = new HumanEatable();
    this.sleepable = new HumanSleepable();
  }
  
  work() {
    console.log('Человек работает');
  }
  
  eat() {
    this.eatable.eat();
  }
  
  sleep() {
    this.sleepable.sleep();
  }
}

class HumanEatable extends Eatable {
  eat() {
    console.log('Человек ест');
  }
}

class HumanSleepable extends Sleepable {
  sleep() {
    console.log('Человек спит');
  }
}

// Робот реализует только Workable
class RobotWorker extends Workable {
  work() {
    console.log('Робот работает 24/7');
  }
}

// Альтернативный подход с композицией
class Robot {
  constructor(workStrategy) {
    this.workStrategy = workStrategy;
  }
  
  work() {
    this.workStrategy.execute();
  }
}

class RobotWorkStrategy {
  execute() {
    console.log('Робот выполняет стандартную работу');
  }
}

// Использование
const human = new HumanWorker();
human.work();
human.eat();
human.sleep();

const robot = new RobotWorker();
robot.work();
// robot.eat(); - робот не имеет этого метода, что правильно!

const advancedRobot = new Robot(new RobotWorkStrategy());
advancedRobot.work();
```

**Преимущества:**
- Классы не переигрывают ненужные методы
- Явно видно какие функции поддерживает класс
- Код более гибкий
- Меньше пустых реализаций

---

## 5. Dependency Inversion Principle (DIP)

### Определение

**Высокоуровневые модули не должны зависеть от низкоуровневых модулей. Оба должны зависеть от абстракций.** Зависимости должны быть на интерфейсы, а не на конкретные реализации.

### Плохо: Нарушение DIP

```javascript
// Класс зависит от конкретной базы данных MySQL
class MySQLDatabase {
  save(data) {
    console.log('Сохранение в MySQL:', data);
  }
  
  get(id) {
    console.log('Получение из MySQL');
  }
}

// Высокоуровневый класс зависит от низкоуровневой реализации
class UserService {
  constructor() {
    this.database = new MySQLDatabase(); // Жестко привязано!
  }
  
  createUser(userData) {
    // ... валидация ...
    this.database.save(userData);
  }
  
  getUser(id) {
    return this.database.get(id);
  }
}

// Проблема: если нужно сменить БД на PostgreSQL, нужно менять UserService!
```

### Хорошо: Соблюдение DIP

```javascript
// Абстракция (интерфейс) для БД
class Database {
  save(data) {
    throw new Error('Метод save() должен быть реализован');
  }
  
  get(id) {
    throw new Error('Метод get() должен быть реализован');
  }
}

// Конкретные реализации
class MySQLDatabase extends Database {
  save(data) {
    console.log('Сохранение в MySQL:', data);
  }
  
  get(id) {
    console.log('Получение из MySQL');
  }
}

class PostgreSQLDatabase extends Database {
  save(data) {
    console.log('Сохранение в PostgreSQL:', data);
  }
  
  get(id) {
    console.log('Получение из PostgreSQL');
  }
}

class MongoDatabase extends Database {
  save(data) {
    console.log('Сохранение в MongoDB:', data);
  }
  
  get(id) {
    console.log('Получение из MongoDB');
  }
}

// Высокоуровневый класс зависит от абстракции, а не от конкретики
class UserService {
  constructor(database) {
    // Принимает любую реализацию Database
    this.database = database;
  }
  
  createUser(userData) {
    // Валидация...
    if (!userData.email) {
      throw new Error('Email обязателен');
    }
    
    this.database.save(userData);
    console.log('Пользователь создан');
  }
  
  getUser(id) {
    return this.database.get(id);
  }
}

// Использование - легко менять БД
const mysqlDB = new MySQLDatabase();
const userService1 = new UserService(mysqlDB);
userService1.createUser({ email: 'user@example.com' });

const postgresDB = new PostgreSQLDatabase();
const userService2 = new UserService(postgresDB);
userService2.createUser({ email: 'admin@example.com' });

const mongoDB = new MongoDatabase();
const userService3 = new UserService(mongoDB);
userService3.createUser({ email: 'guest@example.com' });

// UserService не нужно менять - просто передаем другую БД!
```

**Преимущества:**
- Легко менять реализацию
- Классы слабо связаны
- Легко тестировать (можно использовать mock БД)
- Код более гибкий

### Пример с Dependency Injection контейнером

```javascript
// Контейнер зависимостей
class DIContainer {
  constructor() {
    this.services = {};
  }
  
  register(name, factory) {
    this.services[name] = factory;
  }
  
  get(name) {
    const factory = this.services[name];
    if (!factory) {
      throw new Error(`Сервис ${name} не зарегистрирован`);
    }
    return factory(this);
  }
}

// Регистрация сервисов
const container = new DIContainer();

container.register('database', () => new MySQLDatabase());

container.register('userService', (c) => {
  const database = c.get('database');
  return new UserService(database);
});

// Использование
const userService = container.get('userService');
userService.createUser({ email: 'john@example.com' });

// Смена БД просто - меняем регистрацию
container.register('database', () => new PostgreSQLDatabase());
const userService2 = container.get('userService');
userService2.createUser({ email: 'jane@example.com' });
```

---

## Полный пример: E-commerce система соблюдающая SOLID

```javascript
// === SRP: Каждый класс имеет одну ответственность ===

class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

class Cart {
  constructor() {
    this.items = [];
  }
  
  addItem(product, quantity) {
    this.items.push({ product, quantity });
  }
  
  removeItem(productId) {
    this.items = this.items.filter(item => item.product.id !== productId);
  }
  
  getTotal() {
    return this.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }
}

// === OCP: Открыто для расширения ===

class PaymentMethod {
  process(amount) {
    throw new Error('Метод process() должен быть реализован');
  }
}

class CreditCardPayment extends PaymentMethod {
  constructor(cardNumber) {
    super();
    this.cardNumber = cardNumber;
  }
  
  process(amount) {
    console.log(`Платеж ${amount} обработан кредитной картой ${this.cardNumber}`);
    return true;
  }
}

class BitcoinPayment extends PaymentMethod {
  constructor(address) {
    super();
    this.address = address;
  }
  
  process(amount) {
    console.log(`Платеж ${amount} BTC отправлен на ${this.address}`);
    return true;
  }
}

// === LSP: Подклассы безопасно заменяют базовый класс ===

class Notification {
  send(message) {
    throw new Error('Метод send() должен быть реализован');
  }
}

class EmailNotification extends Notification {
  constructor(email) {
    super();
    this.email = email;
  }
  
  send(message) {
    console.log(`Email отправлен на ${this.email}: ${message}`);
  }
}

class SMSNotification extends Notification {
  constructor(phone) {
    super();
    this.phone = phone;
  }
  
  send(message) {
    console.log(`SMS отправлено на ${this.phone}: ${message}`);
  }
}

// === ISP: Узкие интерфейсы ===

class OrderRepository {
  save(order) {
    throw new Error('Метод save() должен быть реализован');
  }
  
  findById(id) {
    throw new Error('Метод findById() должен быть реализован');
  }
}

class MySQLOrderRepository extends OrderRepository {
  save(order) {
    console.log('Заказ сохранен в MySQL');
  }
  
  findById(id) {
    console.log('Заказ найден в MySQL');
  }
}

// === DIP: Зависимости от абстракций ===

class OrderService {
  constructor(paymentMethod, notification, orderRepository) {
    this.paymentMethod = paymentMethod;
    this.notification = notification;
    this.orderRepository = orderRepository;
  }
  
  processOrder(cart, userEmail, userPhone) {
    if (cart.items.length === 0) {
      throw new Error('Корзина пуста');
    }
    
    const total = cart.getTotal();
    
    // Обработка платежа
    this.paymentMethod.process(total);
    
    // Создание заказа
    const order = {
      id: Date.now(),
      items: cart.items,
      total: total,
      status: 'completed'
    };
    
    // Сохранение заказа
    this.orderRepository.save(order);
    
    // Уведомление пользователя
    this.notification.send(`Заказ #${order.id} на сумму ${total} обработан успешно`);
    
    return order;
  }
}

// === Использование ===

// Создаем товары
const laptop = new Product(1, 'Ноутбук', 999);
const mouse = new Product(2, 'Мышь', 29);

// Создаем корзину
const cart = new Cart();
cart.addItem(laptop, 1);
cart.addItem(mouse, 2);

// Инъекция зависимостей
const paymentMethod = new CreditCardPayment('1234-5678-9012-3456');
const notification = new EmailNotification('user@example.com');
const orderRepository = new MySQLOrderRepository();

// Создаем сервис с инъектированными зависимостями
const orderService = new OrderService(paymentMethod, notification, orderRepository);

// Обработка заказа
const order = orderService.processOrder(cart, 'user@example.com', '+79991234567');
console.log('Заказ:', order);

// === Легко менять реализации ===

// Меняем способ оплаты
const bitcoinPayment = new BitcoinPayment('1A1z7agoat...');
const orderService2 = new OrderService(bitcoinPayment, notification, orderRepository);

// Меняем способ уведомления
const smsNotification = new SMSNotification('+79991234567');
const orderService3 = new OrderService(paymentMethod, smsNotification, orderRepository);

// Всё работает без изменения кода сервиса!
```

---

## Лучшие практики применения SOLID

**ДЕЛАЙ:**
- Применяй SOLID постепенно, не пытайся переделать всё сразу
- Используй dependency injection для управления зависимостями
- Создавай абстракции (базовые классы или интерфейсы)
- Пишите тесты для проверки SOLID принципов
- Рефакторь код когда он начинает нарушать SOLID

**НЕ ДЕЛАЙ:**
- Не переусложняй код избыточной абстракцией
- Не создавай интерфейсы "на всякий случай"
- Не игнорируй SOLID, создавая монолитные классы
- Не пытайся применить все SOLID принципы одновременно
- Не забывай про чистоту кода и читаемость

---

## Выводы

| Принцип | Суть | Преимущество |
|---------|------|-------------|
| **SRP** | Одна ответственность | Легче тестировать и менять |
| **OCP** | Открыто для расширения | Не нужно менять старый код |
| **LSP** | Подклассы заменяют базовый класс | Безопасная полиморфизм |
| **ISP** | Узкие интерфейсы | Классы не зависят от ненужных методов |
| **DIP** | Зависимости от абстракций | Слабая связанность, гибкость |

**SOLID принципы помогают писать чистый, поддерживаемый и расширяемый код!**
