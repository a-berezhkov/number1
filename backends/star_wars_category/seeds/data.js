module.exports = {
  categories: [
    { name: 'Jedi', description: 'Хранители мира и справедливости, использующие светлую сторону Силы.' },
    { name: 'Sith', description: 'Последователи тёмной стороны Силы.' },
    { name: 'Rebels', description: 'Члены Альянса повстанцев и Сопротивления.' },
    { name: 'Droids', description: 'Роботы и дроиды.' },
    { name: 'Bounty Hunters', description: 'Охотники за головами.' }
  ],
  // category — имя категории из списка выше
  characters: [
    { name: 'Luke Skywalker', species: 'Human', homeworld: 'Tatooine', category: 'Jedi', description: 'Фермер, ставший последним джедаем.' },
    { name: 'Obi-Wan Kenobi', species: 'Human', homeworld: 'Stewjon', category: 'Jedi', description: 'Мастер-джедай и наставник Люка.' },
    { name: 'Yoda', species: "Yoda's species", homeworld: 'Unknown', category: 'Jedi', description: 'Великий магистр ордена джедаев.' },
    { name: 'Darth Vader', species: 'Human', homeworld: 'Tatooine', category: 'Sith', description: 'Энакин Скайуокер, павший на тёмную сторону.' },
    { name: 'Emperor Palpatine', species: 'Human', homeworld: 'Naboo', category: 'Sith', description: 'Дарт Сидиус, Император Галактики.' },
    { name: 'Darth Maul', species: 'Zabrak', homeworld: 'Dathomir', category: 'Sith', description: 'Ученик Дарта Сидиуса.' },
    { name: 'Leia Organa', species: 'Human', homeworld: 'Alderaan', category: 'Rebels', description: 'Принцесса и лидер повстанцев.' },
    { name: 'Han Solo', species: 'Human', homeworld: 'Corellia', category: 'Rebels', description: 'Контрабандист, пилот «Тысячелетнего сокола».' },
    { name: 'Chewbacca', species: 'Wookiee', homeworld: 'Kashyyyk', category: 'Rebels', description: 'Верный друг и второй пилот Хана Соло.' },
    { name: 'R2-D2', species: 'Droid', homeworld: 'Naboo', category: 'Droids', description: 'Астромеханический дроид.' },
    { name: 'C-3PO', species: 'Droid', homeworld: 'Tatooine', category: 'Droids', description: 'Протокольный дроид.' },
    { name: 'Boba Fett', species: 'Human', homeworld: 'Kamino', category: 'Bounty Hunters', description: 'Знаменитый охотник за головами.' },
    { name: 'The Mandalorian', species: 'Human', homeworld: 'Aq Vetina', category: 'Bounty Hunters', description: 'Одинокий мандалорец.' }
  ]
};
