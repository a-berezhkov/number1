const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config');
const { User } = require('../models');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

const issueTokens = (user) => ({
  accessToken: jwt.sign({ sub: user.id, role: user.role }, config.accessSecret, { expiresIn: config.accessExpiresIn }),
  refreshToken: jwt.sign({ sub: user.id }, config.refreshSecret, { expiresIn: config.refreshExpiresIn })
});

// Регистрация: роль всегда user, выбрать другую нельзя
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'name, email and password are required' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }
    const exists = await User.findOne({ where: { email: String(email).toLowerCase() } });
    if (exists) return res.status(409).json({ error: 'Email already registered' });

    const user = await User.create({
      name,
      email: String(email).toLowerCase(),
      passwordHash: await bcrypt.hash(password, 10),
      role: 'user'
    });
    const fresh = await User.findByPk(user.id);
    res.status(201).json({ user: fresh, ...issueTokens(fresh) });
  } catch (error) {
    const status = error.name === 'SequelizeValidationError' ? 400 : 500;
    res.status(status).json({ error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email and password are required' });

    const user = await User.scope('withPassword').findOne({ where: { email: String(email).toLowerCase() } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    if (user.isBlocked) return res.status(403).json({ error: 'Account is blocked' });

    const safe = await User.findByPk(user.id);
    res.json({ user: safe, ...issueTokens(safe) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Обмен refresh-токена на новую пару токенов
router.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(400).json({ error: 'refreshToken is required' });
  try {
    const payload = jwt.verify(refreshToken, config.refreshSecret);
    const user = await User.findByPk(payload.sub);
    if (!user) return res.status(401).json({ error: 'User not found' });
    if (user.isBlocked) return res.status(403).json({ error: 'Account is blocked' });
    res.json(issueTokens(user));
  } catch (error) {
    const expired = error.name === 'TokenExpiredError';
    res.status(401).json({ error: expired ? 'Refresh token expired' : 'Invalid refresh token' });
  }
});

// Текущий пользователь (источник истины для роли на frontend)
router.get('/me', authenticate, (req, res) => {
  res.json(req.user);
});

module.exports = router;
