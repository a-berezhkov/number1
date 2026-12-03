const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Category = sequelize.define('Category', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { notEmpty: true } },
  description: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'categories',
  timestamps: true
});

const Character = sequelize.define('Character', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  species: { type: DataTypes.STRING, allowNull: true },
  homeworld: { type: DataTypes.STRING, allowNull: true },
  description: { type: DataTypes.TEXT, allowNull: true },
  imageUrl: { type: DataTypes.STRING, allowNull: true }
}, {
  tableName: 'characters',
  timestamps: true
});

// При удалении категории персонажи остаются, categoryId становится null
Category.hasMany(Character, { foreignKey: 'categoryId', as: 'characters', onDelete: 'SET NULL' });
Character.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

module.exports = { Category, Character };
