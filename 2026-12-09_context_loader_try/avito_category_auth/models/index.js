const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const ROLES = ['user', 'manager', 'admin'];
const AD_STATUSES = ['draft', 'pending', 'rejected', 'published'];

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
  passwordHash: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM(...ROLES), allowNull: false, defaultValue: 'user' },
  isBlocked: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
}, {
  tableName: 'users',
  timestamps: true,
  defaultScope: { attributes: { exclude: ['passwordHash'] } },
  scopes: { withPassword: { attributes: { include: ['passwordHash'] } } }
});

const Category = sequelize.define('Category', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { notEmpty: true } },
  description: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'categories',
  timestamps: true
});

const Ad = sequelize.define('Ad', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  description: { type: DataTypes.TEXT, allowNull: true },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } },
  city: { type: DataTypes.STRING, allowNull: true },
  imageUrl: { type: DataTypes.STRING, allowNull: true },
  status: { type: DataTypes.ENUM(...AD_STATUSES), allowNull: false, defaultValue: 'draft' },
  rejectionReason: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'ads',
  timestamps: true
});

Category.hasMany(Ad, { foreignKey: 'categoryId', as: 'ads', onDelete: 'SET NULL' });
Ad.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });
User.hasMany(Ad, { foreignKey: { name: 'authorId', allowNull: false }, as: 'ads', onDelete: 'CASCADE' });
Ad.belongsTo(User, { foreignKey: 'authorId', as: 'author', targetKey: 'id' });

module.exports = { User, Category, Ad, ROLES, AD_STATUSES };
