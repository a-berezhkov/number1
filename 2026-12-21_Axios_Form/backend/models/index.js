const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const STATUSES = ['в планах', 'завершён'];

const Character = sequelize.define('Character', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  home: { type: DataTypes.STRING, allowNull: false },
  hobby: { type: DataTypes.STRING, allowNull: false, defaultValue: '' }
}, { tableName: 'characters', timestamps: false });

const Trip = sequelize.define('Trip', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false, defaultValue: '' },
  status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'в планах' },
  characterId: { type: DataTypes.INTEGER, allowNull: false }
}, { tableName: 'trips', timestamps: false });

// Удаление персонажа удаляет и все его походы
Character.hasMany(Trip, { foreignKey: 'characterId', onDelete: 'CASCADE' });
Trip.belongsTo(Character, { foreignKey: 'characterId' });

module.exports = { sequelize, Character, Trip, STATUSES };
