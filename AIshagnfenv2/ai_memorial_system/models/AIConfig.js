const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const Memorial = require('./Memorial');

const AIConfig = sequelize.define('AIConfig', {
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
    allowNull: false,
    references: {
      model: Memorial,
      key: 'id',
    },
  },
  personality: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  voiceType: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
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
  tableName: 'ai_configs',
});

// 关联关系
AIConfig.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(AIConfig, { foreignKey: 'userId' });

AIConfig.belongsTo(Memorial, { foreignKey: 'memorialId' });
Memorial.hasOne(AIConfig, { foreignKey: 'memorialId' });

module.exports = AIConfig;