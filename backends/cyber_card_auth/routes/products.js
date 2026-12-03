const express = require('express');
const { Op } = require('sequelize');
const { Product, User, PRODUCT_STATUSES } = require('../models');
const { authenticate, optionalAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

const include = [{ model: User, as: 'author', attributes: ['id', 'name'] }];
const FIELDS = ['title', 'description', 'price', 'oldPrice', 'brand', 'category', 'imageUrl', 'stock'];
const EDITABLE = ['draft', 'rejected'];

const pick = (body) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const handleError = (res, error) => {
  res.status(error.name === 'SequelizeValidationError' ? 400 : 500).json({ error: error.message });
};

const findProduct = (id) => Product.findByPk(id, { include });

async function loadOwnProduct(req, res) {
  const product = await findProduct(req.params.id);
  if (!product) { res.status(404).json({ error: 'Product not found' }); return null; }
  if (product.authorId !== req.user.id) { res.status(403).json({ error: 'Not your product' }); return null; }
  return product;
}

// Публичный каталог: только опубликованные. Фильтры: category, brand, q, minPrice, maxPrice
router.get('/', async (req, res) => {
  try {
    const { category, brand, q, minPrice, maxPrice } = req.query;
    const where = { status: 'published' };
    if (category) where.category = category;
    if (brand) where.brand = brand;
    if (q) where.title = { [Op.like]: `%${q}%` };
    if (minPrice || maxPrice) {
      where.price = {
        ...(minPrice && { [Op.gte]: minPrice }),
        ...(maxPrice && { [Op.lte]: maxPrice })
      };
    }
    res.json(await Product.findAll({ where, include, order: [['id', 'ASC']] }));
  } catch (e) { handleError(res, e); }
});

// Свои карточки менеджера со всеми статусами (?status=)
router.get('/my', authenticate, requireRole('manager'), async (req, res) => {
  try {
    const where = { authorId: req.user.id };
    if (req.query.status) where.status = req.query.status;
    res.json(await Product.findAll({ where, include, order: [['id', 'DESC']] }));
  } catch (e) { handleError(res, e); }
});

// Очередь модерации (по умолчанию status=pending)
router.get('/moderation', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const status = req.query.status || 'pending';
    if (!PRODUCT_STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status' });
    res.json(await Product.findAll({ where: { status }, include, order: [['updatedAt', 'ASC']] }));
  } catch (e) { handleError(res, e); }
});

// Опубликованные — всем; остальные — только автору и админу
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const product = await findProduct(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    const canSee = product.status === 'published'
      || (req.user && (req.user.role === 'admin' || req.user.id === product.authorId));
    if (!canSee) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (e) { handleError(res, e); }
});

// Создание: всегда черновик
router.post('/', authenticate, requireRole('manager'), async (req, res) => {
  try {
    const data = pick(req.body);
    if (!data.title || data.price === undefined) {
      return res.status(400).json({ error: 'title and price are required' });
    }
    const product = await Product.create({ ...data, authorId: req.user.id, status: 'draft' });
    res.status(201).json(await findProduct(product.id));
  } catch (e) { handleError(res, e); }
});

// Редактирование: только черновики и отклонённые
router.put('/:id', authenticate, requireRole('manager'), async (req, res) => {
  try {
    const product = await loadOwnProduct(req, res);
    if (!product) return;
    if (!EDITABLE.includes(product.status)) {
      return res.status(409).json({ error: `Product with status "${product.status}" cannot be edited` });
    }
    await product.update(pick(req.body));
    res.json(await findProduct(product.id));
  } catch (e) { handleError(res, e); }
});

// Отправка на модерацию (draft | rejected -> pending)
router.post('/:id/submit', authenticate, requireRole('manager'), async (req, res) => {
  try {
    const product = await loadOwnProduct(req, res);
    if (!product) return;
    if (!EDITABLE.includes(product.status)) {
      return res.status(409).json({ error: `Product with status "${product.status}" cannot be submitted` });
    }
    await product.update({ status: 'pending', rejectionReason: null });
    res.json(await findProduct(product.id));
  } catch (e) { handleError(res, e); }
});

router.post('/:id/approve', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const product = await findProduct(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (product.status !== 'pending') return res.status(409).json({ error: 'Only pending products can be approved' });
    await product.update({ status: 'published', rejectionReason: null });
    res.json(await findProduct(product.id));
  } catch (e) { handleError(res, e); }
});

router.post('/:id/reject', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const product = await findProduct(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (product.status !== 'pending') return res.status(409).json({ error: 'Only pending products can be rejected' });
    await product.update({ status: 'rejected', rejectionReason: req.body.reason || null });
    res.json(await findProduct(product.id));
  } catch (e) { handleError(res, e); }
});

// Менеджер удаляет свои draft/rejected, админ — любые
router.delete('/:id', authenticate, requireRole('manager', 'admin'), async (req, res) => {
  try {
    const product = await findProduct(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (req.user.role === 'manager') {
      if (product.authorId !== req.user.id) return res.status(403).json({ error: 'Not your product' });
      if (!EDITABLE.includes(product.status)) {
        return res.status(409).json({ error: `Product with status "${product.status}" cannot be deleted` });
      }
    }
    await product.destroy();
    res.json({ message: 'Product deleted successfully' });
  } catch (e) { handleError(res, e); }
});

module.exports = router;
