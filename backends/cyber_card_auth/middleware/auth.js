const jwt = require('jsonwebtoken');
const config = require('../config');
const { User } = require('../models');

function readToken(req) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  return scheme === 'Bearer' && token ? token : null;
}

// Пользователь каждый раз загружается из БД: блокировка и смена роли действуют сразу
async function loadUser(token) {
  const payload = jwt.verify(token, config.accessSecret);
  return User.findByPk(payload.sub);
}

// Обязательная авторизация
async function authenticate(req, res, next) {
  const token = readToken(req);
  if (!token) return res.status(401).json({ error: 'Authorization token required' });
  try {
    const user = await loadUser(token);
    if (!user) return res.status(401).json({ error: 'User not found' });
    if (user.isBlocked) return res.status(403).json({ error: 'Account is blocked' });
    req.user = user;
    next();
  } catch (error) {
    const expired = error.name === 'TokenExpiredError';
    res.status(401).json({ error: expired ? 'Access token expired' : 'Invalid token' });
  }
}

// Необязательная авторизация: без токена или с неверным токеном req.user = null
async function optionalAuth(req, res, next) {
  req.user = null;
  const token = readToken(req);
  if (token) {
    try {
      const user = await loadUser(token);
      if (user && !user.isBlocked) req.user = user;
    } catch (_) { /* игнорируем */ }
  }
  next();
}

const requireRole = (...roles) => (req, res, next) =>
  roles.includes(req.user.role)
    ? next()
    : res.status(403).json({ error: 'Forbidden: insufficient permissions' });

module.exports = { authenticate, optionalAuth, requireRole };
