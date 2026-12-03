# Pokemons REST API

Express + Sequelize + SQLite. CORS открыт для всех источников. При первом запуске (пустая таблица) БД заполняется 10 покемонами из `seeds/pokemons.js`.

```bash
npm install
npm start      # или npm run dev
```

Сервер: `http://localhost:3000`

## Endpoints

- **GET** `/api/pokemons` — список
- **GET** `/api/pokemons/:id` — один покемон
- **POST** `/api/pokemons` — создать (`name`, `type` обязательны; `level` 1–100, `hp`, `description`, `imageUrl`, `caught`)
- **PUT** `/api/pokemons/:id` — обновить
- **DELETE** `/api/pokemons/:id` — удалить
- **DELETE** `/api/pokemons` — удалить всех
- **GET** `/health`
