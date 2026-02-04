const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const Memorial = require('./Memorial');

const Mailbox = sequelize.define('Mailbox', {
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
  memorialId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Memorial,
      key: 'id',
    },
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  sendDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  status: {
    type: DataTypes.ENUM('draft', 'sent', 'read'),
    defaultValue: 'sent',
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
  tableName: 'mailbox',
});

// 关联关系
Mailbox.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Mailbox, { foreignKey: 'userId' });

Mailbox.belongsTo(Memorial, { foreignKey: 'memorialId' });
Memorial.hasMany(Mailbox, { foreignKey: 'memorialId' });

module.exports = Mailbox;