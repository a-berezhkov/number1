const img = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

module.exports = [
  { name: 'Bulbasaur', type: 'Grass', level: 5, hp: 45, description: 'Seed Pokémon with a plant bulb on its back.', imageUrl: img(1), caught: true },
  { name: 'Charmander', type: 'Fire', level: 5, hp: 39, description: 'The flame on its tail shows its life force.', imageUrl: img(4), caught: true },
  { name: 'Squirtle', type: 'Water', level: 5, hp: 44, description: 'Shoots water from its mouth and hides in its shell.', imageUrl: img(7), caught: false },
  { name: 'Pikachu', type: 'Electric', level: 12, hp: 35, description: 'Stores electricity in its cheek pouches.', imageUrl: img(25), caught: true },
  { name: 'Jigglypuff', type: 'Fairy', level: 9, hp: 115, description: 'Sings a lullaby that puts enemies to sleep.', imageUrl: img(39), caught: false },
  { name: 'Gengar', type: 'Ghost', level: 30, hp: 60, description: 'Hides in shadows and lowers the temperature.', imageUrl: img(94), caught: false },
  { name: 'Eevee', type: 'Normal', level: 10, hp: 55, description: 'Can evolve into many different forms.', imageUrl: img(133), caught: true },
  { name: 'Snorlax', type: 'Normal', level: 25, hp: 160, description: 'Sleeps most of the day and eats a lot.', imageUrl: img(143), caught: false },
  { name: 'Dragonite', type: 'Dragon', level: 55, hp: 91, description: 'Can circle the globe in 16 hours.', imageUrl: img(149), caught: false },
  { name: 'Mewtwo', type: 'Psychic', level: 70, hp: 106, description: 'Created by genetic manipulation.', imageUrl: img(150), caught: false }
];
