const express = require('express');

const handleError = (res, error) => {
  const status = ['SequelizeValidationError', 'SequelizeUniqueConstraintError', 'SequelizeForeignKeyConstraintError']
    .includes(error.name) ? 400 : 500;
  res.status(status).json({ error: error.message });
};

// Универсальный CRUD-роутер для модели
module.exports = function crudRouter({ Model, label, fields, required = [], include, listWhere }) {
  const router = express.Router();
  const pick = (body) =>
    Object.fromEntries(fields.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

  router.get('/', async (req, res) => {
    try {
      const where = listWhere ? listWhere(req.query) : {};
      res.json(await Model.findAll({ where, include, order: [['id', 'ASC']] }));
    } catch (e) { handleError(res, e); }
  });

  router.get('/:id', async (req, res) => {
    try {
      const item = await Model.findByPk(req.params.id, { include });
      if (!item) return res.status(404).json({ error: `${label} not found` });
      res.json(item);
    } catch (e) { handleError(res, e); }
  });

  router.post('/', async (req, res) => {
    try {
      const data = pick(req.body);
      const missing = required.filter((f) => !data[f]);
      if (missing.length) return res.status(400).json({ error: `${missing.join(', ')} required` });
      const item = await Model.create(data);
      res.status(201).json(await Model.findByPk(item.id, { include }));
    } catch (e) { handleError(res, e); }
  });

  router.put('/:id', async (req, res) => {
    try {
      const item = await Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ error: `${label} not found` });
      await item.update(pick(req.body));
      res.json(await Model.findByPk(item.id, { include }));
    } catch (e) { handleError(res, e); }
  });

  router.delete('/:id', async (req, res) => {
    try {
      const item = await Model.findByPk(req.params.id);
      if (!item) return res.status(404).json({ error: `${label} not found` });
      await item.destroy();
      res.json({ message: `${label} deleted successfully` });
    } catch (e) { handleError(res, e); }
  });

  router.delete('/', async (req, res) => {
    try {
      const count = await Model.destroy({ where: {} });
      res.json({ message: `${count} deleted successfully` });
    } catch (e) { handleError(res, e); }
  });

  return router;
};
