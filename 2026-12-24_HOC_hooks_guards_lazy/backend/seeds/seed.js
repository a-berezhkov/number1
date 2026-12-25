// Заполнение базы стартовыми данными. Запуск: npm run seed (база очищается!)
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const { sequelize, Character, Trip } = require('../models');
const data = require('./data');

async function seedDatabase() {
  const characters = await Character.bulkCreate(data.characters);
  const idByName = Object.fromEntries(characters.map((r) => [r.name, r.id]));
  await Trip.bulkCreate(data.trips.map(({ character, ...g }) => ({ ...g, characterId: idByName[character] })));
}

module.exports = { seedDatabase };

if (require.main === module) {
  sequelize.sync({ force: true })
    .then(seedDatabase)
    .then(() => console.log(`Готово: ${data.characters.length} персонажей, ${data.trips.length} походов`))
    .then(() => sequelize.close())
    .catch((e) => { console.error(e); process.exit(1); });
}
