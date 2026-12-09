const express = require('express');
const { Category, Ad } = require('../models');
const { authenticate, requireRole } = require('../middleware/auth');

const router = express.Router();

const handleError = (res, error) => {
  const bad = ['SequelizeValidationError', 'SequelizeUniqueConstraintError'].includes(error.name);
  res.status(bad ? 400 : 500).json({ error: error.message });
};

router.get('/', async (req, res) => {
  try {
    res.json(await Category.findAll({ order: [['id', 'ASC']] }));
  } catch (e) { handleError(res, e); }
});

router.get('/:id', async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ error: 'Category not found' });
    res.json(category);
  } catch (e) { handleError(res, e); }
});

router.post('/', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ error: 'name is required' });
    res.status(201).json(await Category.create({ name, description }));
  } catch (e) { handleError(res, e); }
});

router.put('/:id', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ error: 'Category not found' });
    const { name, description } = req.body;
    await category.update({
      ...(name !== undefined && { name }),
      ...(description !== undefined && { description })
    });
    res.json(category);
  } catch (e) { handleError(res, e); }
});

// Объявления удалённой категории остаются, categoryId становится null
router.delete('/:id', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ error: 'Category not found' });
    await Ad.update({ categoryId: null }, { where: { categoryId: category.id } });
    await category.destroy();
    res.json({ message: 'Category deleted successfully' });
  } catch (e) { handleError(res, e); }
});

module.exports = router;
