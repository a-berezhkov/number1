const express = require('express');
const { Character, Trip } = require('../models');
const { isFilled, text, toId } = require('./util');

const router = express.Router();

function validate(body) {
  const errors = {};
  if (!isFilled(body.name)) errors.name = 'Имя обязательно';
  if (!isFilled(body.home)) errors.home = 'Укажите, где живёт персонаж';
  return errors;
}

async function findOr404(req, res) {
  const id = toId(req.params.id);
  const character = id && (await Character.findByPk(id));
  if (!character) res.status(404).json({ error: 'Персонаж не найден' });
  return character;
}

// GET /characters — список персонажей (по id)
router.get('/', async (req, res) => {
  res.json(await Character.findAll({ order: [['id', 'ASC']] }));
});

// GET /characters/:id — один персонаж
router.get('/:id', async (req, res) => {
  const character = await findOr404(req, res);
  if (character) res.json(character);
});

// POST /characters — создать
router.post('/', async (req, res) => {
  const errors = validate(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Не заполнены обязательные поля', fields: errors });
  const character = await Character.create({ name: text(req.body.name), home: text(req.body.home), hobby: text(req.body.hobby) });
  res.status(201).json(character);
});

// PUT /characters/:id — изменить
router.put('/:id', async (req, res) => {
  const character = await findOr404(req, res);
  if (!character) return;
  const errors = validate(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Не заполнены обязательные поля', fields: errors });
  await character.update({ name: text(req.body.name), home: text(req.body.home), hobby: text(req.body.hobby) });
  res.json(character);
});

// DELETE /characters/:id — удалить персонажа и все его походы
router.delete('/:id', async (req, res) => {
  const character = await findOr404(req, res);
  if (!character) return;
  const deletedTrips = await Trip.destroy({ where: { characterId: character.id } });
  await character.destroy();
  res.json({ message: 'Персонаж удалён', id: character.id, deletedTrips });
});

module.exports = router;
