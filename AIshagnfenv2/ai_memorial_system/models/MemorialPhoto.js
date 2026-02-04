const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Memorial = require('./Memorial');

const MemorialPhoto = sequelize.define('MemorialPhoto', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  memorialId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Memorial,
      key: 'id',
    },
  },
  photoPath: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'memorial_photos',
});

// 关联关系
MemorialPhoto.belongsTo(Memorial, { foreignKey: 'memorialId' });
Memorial.hasMany(MemorialPhoto, { foreignKey: 'memorialId' });

module.exports = MemorialPhoto;