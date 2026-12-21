const express = require('express');
const { Character, Trip, STATUSES } = require('../models');
const { isFilled, text, toId } = require('./util');

const router = express.Router();

async function validate(body) {
  const errors = {};
  if (!isFilled(body.title)) errors.title = 'Название обязательно';
  if (!STATUSES.includes(body.status)) errors.status = 'Статус: «в планах» или «завершён»';
  const characterId = toId(body.characterId);
  if (!characterId) errors.characterId = 'Выберите персонажа (число)';
  else if (!(await Character.findByPk(characterId))) errors.characterId = 'Персонаж с таким id не найден';
  return errors;
}

const fromBody = (body) => ({
  title: text(body.title),
  description: text(body.description),
  status: body.status,
  characterId: toId(body.characterId)
});

async function findOr404(req, res) {
  const id = toId(req.params.id);
  const trip = id && (await Trip.findByPk(id));
  if (!trip) res.status(404).json({ error: 'Поход не найден' });
  return trip;
}

// GET /trips и GET /trips?characterId=1
router.get('/', async (req, res) => {
  const where = {};
  if (req.query.characterId !== undefined) where.characterId = toId(req.query.characterId) || 0;
  res.json(await Trip.findAll({ where, order: [['id', 'ASC']] }));
});

// GET /trips/:id
router.get('/:id', async (req, res) => {
  const trip = await findOr404(req, res);
  if (trip) res.json(trip);
});

// POST /trips
router.post('/', async (req, res) => {
  const errors = await validate(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Не заполнены обязательные поля', fields: errors });
  res.status(201).json(await Trip.create(fromBody(req.body)));
});

// PUT /trips/:id
router.put('/:id', async (req, res) => {
  const trip = await findOr404(req, res);
  if (!trip) return;
  const errors = await validate(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Не заполнены обязательные поля', fields: errors });
  await trip.update(fromBody(req.body));
  res.json(trip);
});

// DELETE /trips/:id
router.delete('/:id', async (req, res) => {
  const trip = await findOr404(req, res);
  if (!trip) return;
  await trip.destroy();
  res.json({ message: 'Поход удалён', id: trip.id });
});

module.exports = router;
