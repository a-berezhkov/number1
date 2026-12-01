# React 

## Жизненный цикл компонента

mounting - монтирование компонента в DOM. Это происходит, когда компонент создается и добавляется в DOM.
updating - обновление компонента. Это происходит, когда компонент получает новые пропсы или состояние изменяется.
unmounting - размонтирование компонента из DOM. Это происходит, когда компонент удаляется из DOM.


## useState  - хук состояния

UseState это хук, который позволяет функциональным компонентам React иметь состояние. Он возвращает массив с двумя элементами: текущим значением состояния и функцией для его обновления.

пример использования useState:

```javascript
import React, { useState } from 'react';    

function Counter() {
  // Объявляем новую переменную состояния "count"
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Вы кликнули {count} раз</p>
      <button onClick={() => setCount(count + 1)}>
        Кликни меня
      </button>
    </div>
  );
}
```

Второй параметр useState - это функция, которая позволяет обновить значение состояния. Это функция или значение, которое будет использоваться для обновления состояния. Когда вызывается эта функция, React повторно рендерит компонент с новым значением состояния.
Пример использования useState с функцией начального значения:

```javascript
import React, { useState } from 'react';    

function Counter() {
  // Объявляем новую переменную состояния "count" с функцией начального значения
  const [count, setCount] = useState(() => {
    const initialValue = 0;
    return initialValue;
  });

  return (
    <div>
      <p>Вы кликнули {count} раз</p>
      <button onClick={() => setCount(count + 1)}>
        Кликни меня
      </button>
    </div>
  );
}
```

Состояния нельзя менять напрямую. Вместо этого, вы должны использовать функцию обновления состояния, которая возвращается из useState. Это гарантирует, что React знает о изменении состояния и может повторно рендерить компонент с новым значением.

## useEffect - хук эффекта

UseEffect это хук, который позволяет выполнять побочные эффекты в функциональных компонентах React. **Он принимает два аргумента: функцию эффекта и массив зависимостей**. Функция эффекта выполняется после каждого рендера компонента, а массив зависимостей определяет, когда эффект должен быть выполнен.

пример использования useEffect:

```javascript
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  // Используем useEffect для обновления заголовка документа после каждого рендера
  useEffect(() => {
    document.title = `Вы кликнули ${count} раз`;
  });

  return (
    <div>
      <p>Вы кликнули {count} раз</p>
      <button onClick={() => setCount(count + 1)}>
        Кликни меня
      </button>
    </div>
  );
}
```
Массив зависимостей:

- [] - эффект выполняется только один раз после первого рендера компонента.
- [count] - эффект выполняется после каждого рендера компонента, если значение count изменилось с момента последнего рендера.
- [count, name] - эффект выполняется после каждого рендера компонента, если значение count или name изменилось с момента последнего рендера.    
- пустой массив зависимостей - эффект выполняется после каждого рендера компонента.


## Условные рендеринг

Иногда вы хотите рендерить разные компоненты в зависимости от некоторых условий. Вы можете использовать условные операторы JavaScript, такие как if или оператор ? :.

&& - оператор логического И. Если условие истинно, то компонент будет отрендерен, иначе - нет.  Пример 

```javascript
import React, { useState } from 'react';    
function Example() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {isLoggedIn && <p>Вы вошли в систему</p>}
      {!isLoggedIn && <p>Вы не вошли в систему</p>}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? 'Выйти' : 'Войти'}
      </button>
    </div>
  );
}
```
? : пример использования тернарного оператора:

```javascript
import React, { useState } from 'react';
function Example() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
    return (
        <div>
        {isLoggedIn ? <p>Вы вошли в систему</p> : <p>Вы не вошли в систему</p>}
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
            {isLoggedIn ? 'Выйти' : 'Войти'}
        </button>
        </div>
    );
}```

## async/await

пример с комментариями по использованию async/await:

```javascript
import React, { useState, useEffect } from 'react';

function Example() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Используем useEffect для выполнения асинхронного запроса
  useEffect(() => {
    // Определяем асинхронную функцию внутри useEffect
    const fetchData = async () => {
      try {
        // Выполняем асинхронный запрос к API
        const response = await fetch('https://api.example.com/data');
        const result = await response.json();
        // Обновляем состояние с полученными данными
        setData(result);
      } catch (error) {
        console.error('Ошибка при загрузке данных:', error);
      } finally {
        // Устанавливаем loading в false после завершения запроса
        setLoading(false);
      }
    };

    // Вызываем асинхронную функцию
    fetchData();
  }, []); // Пустой массив зависимостей означает, что эффект выполнится только один раз

  if (loading) {
    return <p>Загрузка...</p>;
  }

  return (
    <div>
      <h1>Данные:</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
```

async  не далает функцию асинхронной, она просто возвращает промис. await заставляет JavaScript ждать до тех пор, пока промис не выполнится, и возвращает его результат.

