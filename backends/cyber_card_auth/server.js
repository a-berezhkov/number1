const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const sequelize = require('./database');
const { User, Product, CartItem } = require('./models');
const seed = require('./seeds/data');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // CORS: разрешены все источники (включая заголовок Authorization)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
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
  const userId = Object.fromEntries(users.map((u) => [u.email, u.id]));

  const products = await Product.bulkCreate(
    seed.products.map(({ author, ...p }) => ({ ...p, authorId: userId[author] }))
  );
  const productId = Object.fromEntries(products.map((p) => [p.title, p.id]));

  await CartItem.bulkCreate(seed.cart.map((c) => ({
    userId: userId[c.user],
    productId: productId[c.product],
    quantity: c.quantity
  })));
  console.log(`Seeded ${seed.users.length} users, ${seed.products.length} products`);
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
