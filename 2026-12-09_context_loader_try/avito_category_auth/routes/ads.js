const express = require('express');
const { Op } = require('sequelize');
const { Ad, Category, User, AD_STATUSES } = require('../models');
const { authenticate, optionalAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

const include = [
  { model: Category, as: 'category' },
  { model: User, as: 'author', attributes: ['id', 'name'] }
];
const FIELDS = ['title', 'description', 'price', 'city', 'imageUrl', 'categoryId'];

const pick = (body) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const handleError = (res, error) => {
  const bad = ['SequelizeValidationError', 'SequelizeForeignKeyConstraintError'].includes(error.name);
  res.status(bad ? 400 : 500).json({ error: error.message });
};

const findAd = (id) => Ad.findByPk(id, { include });

// Менеджер работает только со своими объявлениями
async function loadOwnAd(req, res) {
  const ad = await findAd(req.params.id);
  if (!ad) { res.status(404).json({ error: 'Ad not found' }); return null; }
  if (ad.authorId !== req.user.id) { res.status(403).json({ error: 'Not your ad' }); return null; }
  return ad;
}

const EDITABLE = ['draft', 'rejected'];

// Публичный каталог: только опубликованные. Фильтры: categoryId, q, minPrice, maxPrice
router.get('/', async (req, res) => {
  try {
    const { categoryId, q, minPrice, maxPrice } = req.query;
    const where = { status: 'published' };
    if (categoryId) where.categoryId = categoryId;
    if (q) where.title = { [Op.like]: `%${q}%` };
    if (minPrice || maxPrice) {
      where.price = {
        ...(minPrice && { [Op.gte]: minPrice }),
        ...(maxPrice && { [Op.lte]: maxPrice })
      };
    }
    res.json(await Ad.findAll({ where, include, order: [['id', 'DESC']] }));
  } catch (e) { handleError(res, e); }
});

// Свои объявления менеджера со всеми статусами (?status=)
router.get('/my', authenticate, requireRole('manager'), async (req, res) => {
  try {
    const where = { authorId: req.user.id };
    if (req.query.status) where.status = req.query.status;
    res.json(await Ad.findAll({ where, include, order: [['id', 'DESC']] }));
  } catch (e) { handleError(res, e); }
});

// Очередь модерации (по умолчанию status=pending)
router.get('/moderation', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const status = req.query.status || 'pending';
    if (!AD_STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status' });
    res.json(await Ad.findAll({ where: { status }, include, order: [['updatedAt', 'ASC']] }));
  } catch (e) { handleError(res, e); }
});

// Опубликованные доступны всем; остальные — только автору и админу
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const ad = await findAd(req.params.id);
    if (!ad) return res.status(404).json({ error: 'Ad not found' });
    const canSee = ad.status === 'published'
      || (req.user && (req.user.role === 'admin' || req.user.id === ad.authorId));
    if (!canSee) return res.status(404).json({ error: 'Ad not found' });
    res.json(ad);
  } catch (e) { handleError(res, e); }
});

// Создание: всегда черновик
router.post('/', authenticate, requireRole('manager'), async (req, res) => {
  try {
    const data = pick(req.body);
    if (!data.title || data.price === undefined) {
      return res.status(400).json({ error: 'title and price are required' });
    }
    const ad = await Ad.create({ ...data, authorId: req.user.id, status: 'draft' });
    res.status(201).json(await findAd(ad.id));
  } catch (e) { handleError(res, e); }
});

// Редактирование: только черновики и отклонённые
router.put('/:id', authenticate, requireRole('manager'), async (req, res) => {
  try {
    const ad = await loadOwnAd(req, res);
    if (!ad) return;
    if (!EDITABLE.includes(ad.status)) {
      return res.status(409).json({ error: `Ad with status "${ad.status}" cannot be edited` });
    }
    await ad.update(pick(req.body));
    res.json(await findAd(ad.id));
  } catch (e) { handleError(res, e); }
});

// Отправка на модерацию (draft | rejected -> pending)
router.post('/:id/submit', authenticate, requireRole('manager'), async (req, res) => {
  try {
    const ad = await loadOwnAd(req, res);
    if (!ad) return;
    if (!EDITABLE.includes(ad.status)) {
      return res.status(409).json({ error: `Ad with status "${ad.status}" cannot be submitted` });
    }
    await ad.update({ status: 'pending', rejectionReason: null });
    res.json(await findAd(ad.id));
  } catch (e) { handleError(res, e); }
});

router.post('/:id/approve', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const ad = await findAd(req.params.id);
    if (!ad) return res.status(404).json({ error: 'Ad not found' });
    if (ad.status !== 'pending') return res.status(409).json({ error: 'Only pending ads can be approved' });
    await ad.update({ status: 'published', rejectionReason: null });
    res.json(await findAd(ad.id));
  } catch (e) { handleError(res, e); }
});

router.post('/:id/reject', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const ad = await findAd(req.params.id);
    if (!ad) return res.status(404).json({ error: 'Ad not found' });
    if (ad.status !== 'pending') return res.status(409).json({ error: 'Only pending ads can be rejected' });
    await ad.update({ status: 'rejected', rejectionReason: req.body.reason || null });
    res.json(await findAd(ad.id));
  } catch (e) { handleError(res, e); }
});

// Менеджер удаляет свои черновики/отклонённые, админ — любые
router.delete('/:id', authenticate, requireRole('manager', 'admin'), async (req, res) => {
  try {
    const ad = await findAd(req.params.id);
    if (!ad) return res.status(404).json({ error: 'Ad not found' });
    if (req.user.role === 'manager') {
      if (ad.authorId !== req.user.id) return res.status(403).json({ error: 'Not your ad' });
      if (!EDITABLE.includes(ad.status)) {
        return res.status(409).json({ error: `Ad with status "${ad.status}" cannot be deleted` });
      }
    }
    await ad.destroy();
    res.json({ message: 'Ad deleted successfully' });
  } catch (e) { handleError(res, e); }
});

module.exports = router;
