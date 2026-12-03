const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Pokemon = sequelize.define('Pokemon', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  type: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  level: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1, validate: { min: 1, max: 100 } },
  hp: { type: DataTypes.INTEGER, allowNull: true },
  description: { type: DataTypes.TEXT, allowNull: true },
  imageUrl: { type: DataTypes.STRING, allowNull: true },
  caught: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
}, {
  tableName: 'pokemons',
  timestamps: true
});

module.exports = Pokemon;
