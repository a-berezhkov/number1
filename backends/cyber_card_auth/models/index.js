const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const ROLES = ['user', 'manager', 'admin'];
const PRODUCT_STATUSES = ['draft', 'pending', 'rejected', 'published'];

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

const Product = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  description: { type: DataTypes.TEXT, allowNull: true },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } },
  oldPrice: { type: DataTypes.DECIMAL(10, 2), allowNull: true, validate: { min: 0 } },
  brand: { type: DataTypes.STRING, allowNull: true },
  category: { type: DataTypes.STRING, allowNull: true },
  imageUrl: { type: DataTypes.STRING, allowNull: true },
  stock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, validate: { min: 0 } },
  status: { type: DataTypes.ENUM(...PRODUCT_STATUSES), allowNull: false, defaultValue: 'draft' },
  rejectionReason: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'products',
  timestamps: true
});

const CartItem = sequelize.define('CartItem', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1, validate: { min: 1 } }
}, {
  tableName: 'cart_items',
  timestamps: true,
  indexes: [{ unique: true, fields: ['userId', 'productId'] }]
});

User.hasMany(Product, { foreignKey: { name: 'authorId', allowNull: false }, as: 'products', onDelete: 'CASCADE' });
Product.belongsTo(User, { foreignKey: 'authorId', as: 'author' });

User.hasMany(CartItem, { foreignKey: { name: 'userId', allowNull: false }, as: 'cartItems', onDelete: 'CASCADE' });
CartItem.belongsTo(User, { foreignKey: 'userId' });
Product.hasMany(CartItem, { foreignKey: { name: 'productId', allowNull: false }, onDelete: 'CASCADE' });
CartItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

module.exports = { User, Product, CartItem, ROLES, PRODUCT_STATUSES };
