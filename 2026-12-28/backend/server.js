require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const { sequelize, Character } = require('./models');
const { seedDatabase } = require('./seeds/seed');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // CORS: запросы разрешены с любого адреса (в том числе с localhost:5173)
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'Походы Смешариков API', endpoints: ['/characters', '/trips'] }));
app.use('/characters', require('./routes/characters'));
app.use('/trips', require('./routes/trips'));

// Неизвестный адрес
app.use((req, res) => res.status(404).json({ error: `Маршрут не найден: ${req.method} ${req.originalUrl}` }));

// Ошибки разбора JSON и прочие
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Некорректный JSON в теле запроса' });
  console.error(err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

sequelize.sync()
  .then(async () => { if ((await Character.count()) === 0) await seedDatabase(); })
  .then(() => app.listen(PORT, () => console.log(`Походы Смешариков API: http://localhost:${PORT}`)))
  .catch((error) => console.error('Ошибка запуска сервера:', error));
