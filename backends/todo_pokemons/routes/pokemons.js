const express = require('express');
const Pokemon = require('../models/Pokemon');

const router = express.Router();
const FIELDS = ['name', 'type', 'level', 'hp', 'description', 'imageUrl', 'caught'];

const pick = (body) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const handleError = (res, error) => {
  const status = error.name === 'SequelizeValidationError' ? 400 : 500;
  res.status(status).json({ error: error.message });
};

router.get('/', async (req, res) => {
  try {
    res.json(await Pokemon.findAll({ order: [['id', 'ASC']] }));
  } catch (error) {
    handleError(res, error);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const pokemon = await Pokemon.findByPk(req.params.id);
    if (!pokemon) return res.status(404).json({ error: 'Pokemon not found' });
    res.json(pokemon);
  } catch (error) {
    handleError(res, error);
  }
});

router.post('/', async (req, res) => {
  try {
    const data = pick(req.body);
    if (!data.name || !data.type) {
      return res.status(400).json({ error: 'Name and type are required' });
    }
    res.status(201).json(await Pokemon.create(data));
  } catch (error) {
    handleError(res, error);
  }
});

router.put('/:id', async (req, res) => {
  try {
    const pokemon = await Pokemon.findByPk(req.params.id);
    if (!pokemon) return res.status(404).json({ error: 'Pokemon not found' });
    await pokemon.update(pick(req.body));
    res.json(pokemon);
  } catch (error) {
    handleError(res, error);
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const pokemon = await Pokemon.findByPk(req.params.id);
    if (!pokemon) return res.status(404).json({ error: 'Pokemon not found' });
    await pokemon.destroy();
    res.json({ message: 'Pokemon deleted successfully' });
  } catch (error) {
    handleError(res, error);
  }
});

router.delete('/', async (req, res) => {
  try {
    const count = await Pokemon.destroy({ where: {} });
    res.json({ message: `${count} pokemons deleted successfully` });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
