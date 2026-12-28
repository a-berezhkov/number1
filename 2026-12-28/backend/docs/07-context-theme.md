# 07. Context и тема: createContext, Provider, useContext, localStorage

[← 06. Формы](06-forms.md) · [К README](../README.md) · Далее: [08. Частые ошибки](08-mistakes.md)

## Содержание

- [Зачем нужен Context](#зачем-нужен-context)
- [Три шага: создать, передать, получить](#три-шага-создать-передать-получить)
- [Пример: язык интерфейса с сохранением в localStorage](#пример-язык-интерфейса-с-сохранением-в-localstorage)
- [localStorage](#localstorage)
- [Тема оформления: класс или атрибут data-theme](#тема-оформления-класс-или-атрибут-data-theme)
- [Где хранить контекст и провайдер](#где-хранить-контекст-и-провайдер)
- [Частые ошибки](#частые-ошибки)

## Зачем нужен Context

Обычно данные передаются сверху вниз через пропсы. Если значение нужно многим компонентам на разных уровнях (например, тема оформления), передавать его через каждый промежуточный компонент неудобно. Context позволяет «положить» значение для всего поддерева и «взять» его в любом компоненте внутри.

## Три шага: создать, передать, получить

1. **Создать** контекст: `const MyContext = createContext(значениеПоУмолчанию)`.
2. **Передать** значение через провайдер: `<MyContext.Provider value={...}>` (в React 19 можно писать короче: `<MyContext value={...}>`).
3. **Получить** значение в компоненте: `const value = useContext(MyContext)`.

Значение по умолчанию используется, только если компонент находится вне провайдера.

## Пример: язык интерфейса с сохранением в localStorage

Пример: язык интерфейса (`"ru"` или `"en"`), который запоминается в `localStorage`. Обычно контекст и провайдер кладут в отдельные файлы.

```jsx
// LanguageContext.js
import { createContext } from "react";
export const LanguageContext = createContext(null);
```

```jsx
// LanguageProvider.jsx
import { useEffect, useState } from "react";
import { LanguageContext } from "./LanguageContext";

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem("language") || "ru");

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  function toggleLanguage() {
    setLanguage((lang) => (lang === "ru" ? "en" : "ru"));
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
```

```jsx
// main.jsx: оборачиваем приложение
<LanguageProvider>
  <RouterProvider router={router} />
</LanguageProvider>
```

```jsx
// любой компонент внутри провайдера
import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const { language, toggleLanguage } = useContext(LanguageContext);

<button onClick={toggleLanguage}>{language === "ru" ? "EN" : "RU"}</button>
```

- `children` — всё, что находится внутри компонента: `<LanguageProvider>...</LanguageProvider>`.
- Функция внутри `useState(() => ...)` выполняется один раз: значение из `localStorage` читается только при первом рендере.
- Эффект с `[language]` сохраняет язык при каждом изменении.
- Когда меняется значение контекста, перерисовываются все компоненты, которые его читают.

## localStorage

`localStorage` — хранилище браузера, которое сохраняется после перезагрузки страницы и закрытия вкладки.

| Метод | Что делает |
|---|---|
| `localStorage.getItem("key")` | прочитать значение; если ключа нет — `null` |
| `localStorage.setItem("key", value)` | записать значение |
| `localStorage.removeItem("key")` | удалить ключ |

- Хранятся только **строки**. Объекты сохраняют через `JSON.stringify` и читают через `JSON.parse`.
- У каждого сайта своё хранилище. Посмотреть его: DevTools → Application (Приложение) → Local Storage.
- `null || "ru"` даёт `"ru"`, поэтому так удобно задавать значение по умолчанию.

## Тема оформления: класс или атрибут data-theme

Тема — такой же пример общего значения, как язык: `"light"` или `"dark"`. Её хранят в контексте, переключают кнопкой и сохраняют в `localStorage`, чтобы она осталась после перезагрузки.

Чтобы стили применились, выбранную тему нужно отразить в разметке. Есть два способа.

**Способ 1. Класс на корневом элементе** (так устроены выданные стили этой работы, см. `styles/Классы.md`):

```jsx
<div className={`app theme-${theme}`}>
  ...
</div>
```

Для тёмной темы получится `class="app theme-dark"`.

**Способ 2. Атрибут `data-theme`** — распространённый способ, который поддерживают многие наборы стилей:

```jsx
<div className="app" data-theme={theme}>
  ...
</div>
```

Для тёмной темы получится `data-theme="dark"`. В CSS такой элемент выбирается селектором `[data-theme="dark"]`. Атрибут можно ставить и на `document.documentElement` (элемент `<html>`):

```js
document.documentElement.setAttribute("data-theme", theme);
```

В этой работе используйте способ, который описан в `styles/Классы.md`: класс `theme-dark` на корневом элементе с классом `app`. Главное, что тема берётся из контекста, а не передаётся пропсами через все компоненты.

## Где хранить контекст и провайдер

```
src/context/
├── LanguageContext.js     # createContext
└── LanguageProvider.jsx   # состояние, localStorage, Provider
```

Если контекст лежит в одном файле с компонентом-провайдером, линтер может выдать предупреждение `Fast refresh only works when a file only exports components`. Поэтому контекст выносят в отдельный файл.

## Частые ошибки

| Симптом | Причина |
|---|---|
| `useContext` возвращает `null` или значение по умолчанию | компонент находится вне провайдера, или провайдер не передал `value` |
| Тема сбрасывается после перезагрузки | значение не читается из `localStorage` при старте или не сохраняется при изменении |
| Тема меняется, но вид страницы нет | не поставлен класс (или атрибут) темы на корневой элемент |
| `Cannot destructure property ... of useContext(...) as it is null` | то же, что первая строка: нет провайдера выше по дереву |
| Предупреждение `Fast refresh` | контекст и компонент экспортируются из одного файла |

---

[← 06. Формы](06-forms.md) · [К README](../README.md) · Далее: [08. Частые ошибки](08-mistakes.md)

*Если есть интернет (необязательно): https://react.dev/learn/passing-data-deeply-with-context · https://react.dev/reference/react/useContext · https://developer.mozilla.org/ru/docs/Web/API/Window/localStorage*
