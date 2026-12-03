const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const sequelize = require('./database');
const { User, Category, Ad } = require('./models');
const seed = require('./seeds/data');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // CORS: разрешены все источники (включая заголовок Authorization)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/ads', require('./routes/ads'));
app.use('/api/users', require('./routes/users'));

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

async function seedDatabase() {
  if ((await User.count()) > 0) return;

  const users = await User.bulkCreate(
    await Promise.all(seed.users.map(async ({ password, ...u }) => ({
      ...u,
      passwordHash: await bcrypt.hash(password, 10)
    })))
  );
  const categories = await Category.bulkCreate(seed.categories);
  const userId = Object.fromEntries(users.map((u) => [u.email, u.id]));
  const categoryId = Object.fromEntries(categories.map((c) => [c.name, c.id]));

  await Ad.bulkCreate(seed.ads.map(({ author, category, ...ad }) => ({
    ...ad,
    authorId: userId[author],
    categoryId: categoryId[category]
  })));
  console.log(`Seeded ${seed.users.length} users, ${seed.categories.length} categories, ${seed.ads.length} ads`);
}

sequelize.sync({ alter: true })
  .then(seedDatabase)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error starting server:', error);
  });
