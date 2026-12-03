const express = require('express');
const { CartItem, Product } = require('../models');
const { authenticate } = require('../middleware/auth');

const router = express.Router();
router.use(authenticate);

const include = [{ model: Product, as: 'product' }];

// Корзина содержит только опубликованные товары; итоги считаются на сервере
async function buildCart(userId) {
  const all = await CartItem.findAll({ where: { userId }, include, order: [['id', 'ASC']] });
  const items = all.filter((i) => i.product && i.product.status === 'published');
  const totalQuantity = items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = items.reduce((s, i) => s + i.quantity * Number(i.product.price), 0);
  return { items, totalQuantity, totalPrice: Math.round(totalPrice * 100) / 100 };
}

const validQuantity = (q) => Number.isInteger(q) && q >= 1;

const handleError = (res, error) => res.status(500).json({ error: error.message });

router.get('/', async (req, res) => {
  try {
    res.json(await buildCart(req.user.id));
  } catch (e) { handleError(res, e); }
});

// Добавить товар; если он уже в корзине — увеличить количество
router.post('/', async (req, res) => {
  try {
    const productId = Number(req.body.productId);
    const quantity = req.body.quantity === undefined ? 1 : Number(req.body.quantity);
    if (!Number.isInteger(productId)) return res.status(400).json({ error: 'productId is required' });
    if (!validQuantity(quantity)) return res.status(400).json({ error: 'quantity must be a positive integer' });

    const product = await Product.findByPk(productId);
    if (!product || product.status !== 'published') return res.status(404).json({ error: 'Product not found' });

    const existing = await CartItem.findOne({ where: { userId: req.user.id, productId } });
    const newQuantity = (existing ? existing.quantity : 0) + quantity;
    if (newQuantity > product.stock) {
      return res.status(409).json({ error: `Not enough stock (available: ${product.stock})` });
    }
    if (existing) await existing.update({ quantity: newQuantity });
    else await CartItem.create({ userId: req.user.id, productId, quantity });

    res.status(201).json(await buildCart(req.user.id));
  } catch (e) { handleError(res, e); }
});

// Установить количество
router.put('/:productId', async (req, res) => {
  try {
    const quantity = Number(req.body.quantity);
    if (!validQuantity(quantity)) return res.status(400).json({ error: 'quantity must be a positive integer' });

    const item = await CartItem.findOne({
      where: { userId: req.user.id, productId: req.params.productId },
      include
    });
    if (!item) return res.status(404).json({ error: 'Item not in cart' });
    if (quantity > item.product.stock) {
      return res.status(409).json({ error: `Not enough stock (available: ${item.product.stock})` });
    }
    await item.update({ quantity });
    res.json(await buildCart(req.user.id));
  } catch (e) { handleError(res, e); }
});

router.delete('/:productId', async (req, res) => {
  try {
    const count = await CartItem.destroy({
      where: { userId: req.user.id, productId: req.params.productId }
    });
    if (!count) return res.status(404).json({ error: 'Item not in cart' });
    res.json(await buildCart(req.user.id));
  } catch (e) { handleError(res, e); }
});

router.delete('/', async (req, res) => {
  try {
    await CartItem.destroy({ where: { userId: req.user.id } });
    res.json(await buildCart(req.user.id));
  } catch (e) { handleError(res, e); }
});

module.exports = router;
