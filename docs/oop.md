# Объектно-ориентированное программирование (ООП)

## Что такое ООП?

Объектно-ориентированное программирование (ООП) — это парадигма программирования, основанная на концепции "объектов" и "классов". ООП позволяет организовать код в логические единицы, которые содержат данные (свойства) и функции (методы) для работы с этими данными.

Основная идея ООП — создавать модели реального мира в коде, делая его более структурированным, переиспользуемым и легким для поддержки.

---

## Четыре основных принципа ООП

### 1. **Инкапсуляция (Encapsulation)**

Инкапсуляция — это принцип скрытия внутренних деталей объекта и предоставления только необходимого интерфейса для взаимодействия с ним.

**Цель:** Защитить данные от несанкционированного доступа и изменения.

#### Пример на JavaScript:

```javascript
class BankAccount {
  #balance = 0; // Приватное свойство (скрыто)

  constructor(initialBalance) {
    this.#balance = initialBalance;
  }

  // Публичный метод для получения баланса
  getBalance() {
    return this.#balance;
  }

  // Публичный метод для пополнения счета
  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      console.log(`Пополнено на ${amount}. Баланс: ${this.#balance}`);
    } else {
      console.log('Сумма должна быть больше 0');
    }
  }

  // Публичный метод для снятия денег
  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
      console.log(`Снято ${amount}. Баланс: ${this.#balance}`);
    } else {
      console.log('Недостаточно средств или некорректная сумма');
    }
  }
}

// Использование
const account = new BankAccount(1000);
account.deposit(500); // Пополнено на 500. Баланс: 1500
account.withdraw(200); // Снято 200. Баланс: 1300
console.log(account.getBalance()); // 1300
// account.#balance; // ❌ Ошибка: приватное свойство недоступно
```

---

### 2. **Наследование (Inheritance)**

Наследование — это механизм, который позволяет создавать новые классы на основе существующих классов, переиспользуя и расширяя их функциональность.

**Цель:** Избежать дублирования кода и создавать иерархию классов.

#### Пример на JavaScript:

```javascript
// Базовый класс (Родитель)
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} издает звук`);
  }

  sleep() {
    console.log(`${this.name} спит`);
  }
}

// Класс-наследник (Дочерний класс)
class Dog extends Animal {
  constructor(name, breed) {
    super(name); // Вызов конструктора родителя
    this.breed = breed;
  }

  speak() {
    console.log(`${this.name} лает: Гав!`);
  }

  fetch() {
    console.log(`${this.name} приносит палку`);
  }
}

// Другой класс-наследник
class Cat extends Animal {
  constructor(name, color) {
    super(name);
    this.color = color;
  }

  speak() {
    console.log(`${this.name} мяукает: Мяу!`);
  }

  scratch() {
    console.log(`${this.name} царапает когтями`);
  }
}

// Использование
const dog = new Dog('Рекс', 'Овчарка');
dog.speak(); // Рекс лает: Гав!
dog.fetch(); // Рекс приносит палку
dog.sleep(); // Рекс спит

const cat = new Cat('Мурка', 'Черная');
cat.speak(); // Мурка мяукает: Мяу!
cat.scratch(); // Мурка царапает когтями
```

---

### 3. **Полиморфизм (Polymorphism)**

Полиморфизм — это способность объектов одного типа принимать разные формы и позволяет вызывать одну и ту же функцию по-разному в зависимости от объекта.

**Цель:** Написать гибкий код, который работает с разными типами объектов единообразно.

#### Пример на JavaScript:

```javascript
class Shape {
  getArea() {
    throw new Error('Метод getArea должен быть переопределен');
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }

  getArea() {
    return (this.base * this.height) / 2;
  }
}

// Функция, которая работает с любой фигурой
function printArea(shape) {
  console.log(`Площадь: ${shape.getArea().toFixed(2)}`);
}

// Использование
const circle = new Circle(5);
const rectangle = new Rectangle(4, 6);
const triangle = new Triangle(3, 4);

printArea(circle); // Площадь: 78.54
printArea(rectangle); // Площадь: 24.00
printArea(triangle); // Площадь: 6.00

// Работа с массивом разных фигур
const shapes = [circle, rectangle, triangle];
shapes.forEach(shape => printArea(shape));
```

---

### 4. **Абстракция (Abstraction)**

Абстракция — это принцип скрытия сложности и предоставления только существенных особенностей объекта.

**Цель:** Упростить использование объектов, скрыв ненужные детали реализации.

#### Пример на JavaScript:

```javascript
class PaymentProcessor {
  // Абстрактный метод — должен быть переопределен в подклассе
  processPayment(amount) {
    throw new Error('Метод processPayment должен быть реализован');
  }

  // Публичный интерфейс, скрывающий сложность
  pay(amount) {
    if (this.validate(amount)) {
      this.processPayment(amount);
      this.log(amount);
    } else {
      console.log('Платеж отклонен: некорректная сумма');
    }
  }

  // Вспомогательные методы (скрыта реализация)
  validate(amount) {
    return amount > 0;
  }

  log(amount) {
    console.log(`Платеж на сумму ${amount} обработан`);
  }
}

class CreditCardProcessor extends PaymentProcessor {
  constructor(cardNumber) {
    super();
    this.cardNumber = cardNumber;
  }

  processPayment(amount) {
    console.log(`Снятие ${amount} со счета карты ${this.cardNumber.slice(-4)}`);
  }
}

class PayPalProcessor extends PaymentProcessor {
  constructor(email) {
    super();
    this.email = email;
  }

  processPayment(amount) {
    console.log(`Переводится ${amount} на PayPal аккаунт ${this.email}`);
  }
}

// Использование
const cardProcessor = new CreditCardProcessor('1234567890123456');
cardProcessor.pay(100); // Снятие 100 со счета карты 3456
                        // Платеж на сумму 100 обработан

const paypalProcessor = new PayPalProcessor('user@example.com');
paypalProcessor.pay(50); // Переводится 50 на PayPal аккаунт user@example.com
                         // Платеж на сумму 50 обработан
```

---

## Преимущества ООП

✅ **Модульность** — код организован в логические блоки (классы)

✅ **Переиспользуемость** — классы и объекты можно переиспользовать в разных частях приложения

✅ **Поддерживаемость** — легче искать и исправлять ошибки

✅ **Масштабируемость** — легче добавлять новые функции и возможности

✅ **Защита данных** — инкапсуляция скрывает внутренние детали

---

## Практический пример: Система управления библиотекой

```javascript
class Book {
  constructor(title, author, isbn, year) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.year = year;
  }

  getInfo() {
    return `${this.title} (${this.author}, ${this.year})`;
  }
}

class Library {
  constructor(name) {
    this.name = name;
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
    console.log(`Книга "${book.title}" добавлена в библиотеку "${this.name}"`);
  }

  removeBook(isbn) {
    this.books = this.books.filter(book => book.isbn !== isbn);
    console.log(`Книга с ISBN ${isbn} удалена`);
  }

  findBookByAuthor(author) {
    return this.books.filter(book => book.author === author);
  }

  findBookByTitle(title) {
    return this.books.find(book => book.title.includes(title));
  }

  listAllBooks() {
    console.log(`\n📚 Библиотека "${this.name}":`);
    this.books.forEach((book, index) => {
      console.log(`${index + 1}. ${book.getInfo()}`);
    });
  }
}

// Использование
const myLibrary = new Library('Городская библиотека');

const book1 = new Book('Война и мир', 'Лев Толстой', '001', 1869);
const book2 = new Book('Преступление и наказание', 'Федор Достоевский', '002', 1866);
const book3 = new Book('Мастер и Маргарита', 'Михаил Булгаков', '003', 1966);

myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);

myLibrary.listAllBooks();
// 📚 Библиотека "Городская библиотека":
// 1. Война и мир (Лев Толстой, 1869)
// 2. Преступление и наказание (Федор Достоевский, 1866)
// 3. Мастер и Маргарита (Михаил Булгаков, 1966)

const dostoevskyBooks = myLibrary.findBookByAuthor('Федор Достоевский');
console.log('\n🔍 Книги Достоевского:', dostoevskyBooks);

myLibrary.removeBook('002');
myLibrary.listAllBooks();
// 📚 Библиотека "Городская библиотека":
// 1. Война и мир (Лев Толстой, 1869)
// 2. Мастер и Маргарита (Михаил Булгаков, 1966)
```

---

## SOLID принципы (расширенное ООП)

Дополнительные принципы для написания чистого кода:

- **S** - Single Responsibility Principle (Принцип единственной ответственности)
- **O** - Open/Closed Principle (Принцип открытости/закрытости)
- **L** - Liskov Substitution Principle (Принцип подстановки Барбары Лисков)
- **I** - Interface Segregation Principle (Принцип разделения интерфейса)
- **D** - Dependency Inversion Principle (Принцип инверсии зависимостей)

---

## Заключение

ООП — это мощная парадигма, которая делает код более организованным, переиспользуемым и легким для поддержки. Четыре основных принципа (инкапсуляция, наследование, полиморфизм и абстракция) являются фундаментом для написания качественного объектно-ориентированного кода.