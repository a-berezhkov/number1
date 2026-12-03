const express = require('express');
const cors = require('cors');
const sequelize = require('./database');
const Pokemon = require('./models/Pokemon');
const seedPokemons = require('./seeds/pokemons');
const pokemonRoutes = require('./routes/pokemons');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // CORS: разрешены все источники
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/pokemons', pokemonRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

sequelize.sync({ alter: true })
  .then(async () => {
    if ((await Pokemon.count()) === 0) {
      await Pokemon.bulkCreate(seedPokemons);
      console.log(`Seeded ${seedPokemons.length} pokemons`);
    }
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error starting server:', error);
  });
