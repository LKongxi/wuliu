const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Memorial = sequelize.define('Memorial', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id',
    },
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  birthDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  deathDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  relationship: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  backgroundImage: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'memorials',
});

// 关联关系
Memorial.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Memorial, { foreignKey: 'userId' });

module.exports = Memorial;