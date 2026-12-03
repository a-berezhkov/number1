const express = require('express');
const { User, ROLES } = require('../models');
const { authenticate, requireRole } = require('../middleware/auth');

const router = express.Router();
router.use(authenticate, requireRole('admin'));

router.get('/', async (req, res) => {
  try {
    res.json(await User.findAll({ order: [['id', 'ASC']] }));
  } catch (e) { res.status(500).json({ error: e.message }); }
});

async function setBlocked(req, res, isBlocked) {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    if (isBlocked && user.id === req.user.id) {
      return res.status(400).json({ error: 'You cannot block yourself' });
    }
    await user.update({ isBlocked });
    res.json(user);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

router.patch('/:id/block', (req, res) => setBlocked(req, res, true));
router.patch('/:id/unblock', (req, res) => setBlocked(req, res, false));

// Назначение роли (регистрация даёт только user)
router.patch('/:id/role', async (req, res) => {
  try {
    const { role } = req.body;
    if (!ROLES.includes(role)) return res.status(400).json({ error: `role must be one of: ${ROLES.join(', ')}` });
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    if (user.id === req.user.id) return res.status(400).json({ error: 'You cannot change your own role' });
    await user.update({ role });
    res.json(user);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
