# Компоненты и Props в React

## Что такое компонент?

**Компонент** — это переиспользуемый блок кода, который отображает часть пользовательского интерфейса. Это функция  которые возвращают JSX (описание того, что должно отобразиться на экране).
к
### Функциональные компоненты

```jsx
function Welcome() {
  return <h1>Привет, мир!</h1>;
}
```

---

## Что такое Props?

**Props** (properties, свойства) — это способ передачи данных в компонент. Они похожи на параметры функции.

### Основные характеристики Props:
- Передаются в компонент как аргументы
- Только для чтения (читай-только)
- Позволяют переиспользовать один компонент с разными данными
- Текут только вниз (от родителя к дочернему компоненту)

---

## Простой пример: Компонент с Props

### Компонент Button
```jsx
function Button(props) {
  return <button>{props.text}</button>;
}

// Использование:
<Button text="Нажми меня" />
<Button text="Отправить" />
```

**Результат:**
```html
<button>Нажми меня</button>
<button>Отправить</button>
```

---

## Деструктуризация Props

Вместо `props.name`, можно сразу распаковать нужные значения:

```jsx
// ❌ Старый способ
function Greeting(props) {
  return <h1>Привет, {props.name}!</h1>;
}

// ✅ Лучший способ
function Greeting({ name }) {
  return <h1>Привет, {name}!</h1>;
}

// Использование:
<Greeting name="Иван" />
```

---

## Практические примеры

### Пример 1: Карточка товара

```jsx
function ProductCard({ image, title, price, description }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <p>{description}</p>
      <span className="price">${price}</span>
      <button>Купить</button>
    </div>
  );
}

// Использование:
<ProductCard 
  image="/laptop.jpg"
  title="Ноутбук"
  price={999}
  description="Мощный ноутбук для работы"
/>

<ProductCard 
  image="/phone.jpg"
  title="Смартфон"
  price={599}
  description="Современный смартфон"
/>
```

---

### Пример 2: Компонент с несколькими props

```jsx
function UserProfile({ name, age, email, role }) {
  return (
    <div className="profile">
      <h1>{name}</h1>
      <p>Возраст: {age}</p>
      <p>Email: {email}</p>
      <p>Роль: {role}</p>
    </div>
  );
}

// Использование:
<UserProfile 
  name="Мария"
  age={28}
  email="maria@example.com"
  role="Разработчик"
/>
```

---

### Пример 3: Компонент с функциями как props

```jsx
function ConfirmButton({ onConfirm, onCancel, message }) {
  return (
    <div>
      <p>{message}</p>
      <button onClick={onConfirm}>Да</button>
      <button onClick={onCancel}>Нет</button>
    </div>
  );
}

// Использование:
function App() {
  const handleConfirm = () => console.log("Подтверждено!");
  const handleCancel = () => console.log("Отменено!");

  return (
    <ConfirmButton 
      message="Вы уверены?"
      onConfirm={handleConfirm}
      onCancel={handleCancel}
    />
  );
}
```

---

### Пример 4: Props с детьми (children)

```jsx
function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="content">
        {children}
      </div>
    </div>
  );
}

// Использование:
<Card title="Статья">
  <p>Это содержимое карточки</p>
  <button>Читать дальше</button>
</Card>

<Card title="Комментарий">
  <img src="/avatar.jpg" alt="Avatar" />
  <p>Это интересно!</p>
</Card>
```

---

### Пример 5: Список компонентов

```jsx
function TodoItem({ id, text, completed, onToggle, onDelete }) {
  return (
    <li className={completed ? 'completed' : ''}>
      <input 
        type="checkbox" 
        checked={completed}
        onChange={() => onToggle(id)}
      />
      <span>{text}</span>
      <button onClick={() => onDelete(id)}>Удалить</button>
    </li>
  );
}

function TodoList({ todos, onToggleTodo, onDeleteTodo }) {
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          id={todo.id}
          text={todo.text}
          completed={todo.completed}
          onToggle={onToggleTodo}
          onDelete={onDeleteTodo}
        />
      ))}
    </ul>
  );
}

// Использование:
const todos = [
  { id: 1, text: 'Купить хлеб', completed: false },
  { id: 2, text: 'Написать письмо', completed: true },
  { id: 3, text: 'Позвонить другу', completed: false }
];

<TodoList 
  todos={todos}
  onToggleTodo={(id) => console.log('Переключить', id)}
  onDeleteTodo={(id) => console.log('Удалить', id)}
/>
```

---

## Default Props (Значения по умолчанию)

```jsx
function Greeting({ name = "Гость", greeting = "Привет" }) {
  return <h1>{greeting}, {name}!</h1>;
}

// Использование:
<Greeting />  
// Результат: "Привет, Гость!"

<Greeting name="Иван" />
// Результат: "Привет, Иван!"

<Greeting name="Мария" greeting="Добро пожаловать" />
// Результат: "Добро пожаловать, Мария!"
```

---

## Spread оператор для Props

```jsx
function Button(props) {
  return <button {...props} />;
}

// Использование:
<Button 
  onClick={() => alert('Кликнуто!')} 
  disabled={false}
  className="primary"
>
  Нажми меня
</Button>
```

---

## PropTypes для проверки типов (опционально)

```jsx
import PropTypes from 'prop-types';

function ProductCard({ title, price, inStock }) {
  return <div>{title}: ${price}</div>;
}

ProductCard.propTypes = {
  title: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  inStock: PropTypes.bool
};

ProductCard.defaultProps = {
  inStock: true
};
```

---

## Правила использования Props

ДЕЛАЙ:
- Передавай данные сверху вниз (от родителя к дочернему компоненту)
- Используй деструктуризацию для читаемости
- Задавай значения по умолчанию
- Называй функции-props с префиксом `on` (onDelete, onConfirm)

НЕ ДЕЛАЙ:
- Не пытайся изменять props внутри компонента
- Не используй props для состояния, которое меняется (используй useState)
- Не передавай объекты или функции как props без необходимости (могут вызвать лишние перерендеры)

---

## Полный пример: Список покупок

```jsx
function ShoppingItem({ item, onRemove, onQuantityChange }) {
  return (
    <div className="shopping-item">
      <span>{item.name}</span>
      <input 
        type="number" 
        value={item.quantity}
        onChange={(e) => onQuantityChange(item.id, e.target.value)}
        min="1"
      />
      <span>${item.price * item.quantity}</span>
      <button onClick={() => onRemove(item.id)}>Удалить</button>
    </div>
  );
}

function ShoppingList({ items, onRemoveItem, onUpdateQuantity }) {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="shopping-list">
      <h1>Список покупок</h1>
      <div className="items">
        {items.map(item => (
          <ShoppingItem
            key={item.id}
            item={item}
            onRemove={onRemoveItem}
            onQuantityChange={onUpdateQuantity}
          />
        ))}
      </div>
      <div className="total">
        <strong>Итого: ${total.toFixed(2)}</strong>
      </div>
    </div>
  );
}

// Использование в App:
function App() {
  const [items, setItems] = React.useState([
    { id: 1, name: 'Яблоки', price: 2.50, quantity: 3 },
    { id: 2, name: 'Хлеб', price: 1.50, quantity: 1 },
    { id: 3, name: 'Молоко', price: 3.00, quantity: 2 }
  ]);

  const handleRemove = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleQuantityChange = (id, quantity) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: parseInt(quantity) } : item
    ));
  };

  return (
    <ShoppingList 
      items={items}
      onRemoveItem={handleRemove}
      onUpdateQuantity={handleQuantityChange}
    />
  );
}
```

---

## Выводы

| Концепция | Описание |
|-----------|---------|
| **Компонент** | Переиспользуемый блок кода, возвращающий JSX |
| **Props** | Способ передачи данных в компонент |
| **Деструктуризация** | Распаковка переменных из props |
| **Children** | Встроенный props для содержимого компонента |
| **Default Props** | Значения по умолчанию если prop не передан |
| **Функции как props** | Способ передачи действий из родителя в компонент |

**Props — это основа для создания гибких и переиспользуемых компонентов в React!
