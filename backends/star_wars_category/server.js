const express = require('express');
const cors = require('cors');
const sequelize = require('./database');
const { Category, Character } = require('./models');
const seed = require('./seeds/data');
const crudRouter = require('./routes/crud');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // CORS: разрешены все источники
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/categories', crudRouter({
  Model: Category,
  label: 'Category',
  fields: ['name', 'description'],
  required: ['name']
}));

app.use('/api/characters', crudRouter({
  Model: Character,
  label: 'Character',
  fields: ['name', 'species', 'homeworld', 'description', 'imageUrl', 'categoryId'],
  required: ['name'],
  include: [{ model: Category, as: 'category' }],
  listWhere: (q) => (q.categoryId ? { categoryId: q.categoryId } : {})
}));

app.get('/api/categories/:id/characters', async (req, res) => {
  const category = await Category.findByPk(req.params.id);
  if (!category) return res.status(404).json({ error: 'Category not found' });
  res.json(await Character.findAll({ where: { categoryId: category.id }, order: [['id', 'ASC']] }));
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

async function seedDatabase() {
  if ((await Category.count()) > 0) return;
  const categories = await Category.bulkCreate(seed.categories);
  const idByName = Object.fromEntries(categories.map((c) => [c.name, c.id]));
  await Character.bulkCreate(
    seed.characters.map(({ category, ...rest }) => ({ ...rest, categoryId: idByName[category] }))
  );
  console.log(`Seeded ${seed.categories.length} categories, ${seed.characters.length} characters`);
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
