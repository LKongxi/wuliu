const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const FamilyMember = sequelize.define('FamilyMember', {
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
    allowNull: true,
  },
  relationship: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  fatherId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'FamilyMember',
      key: 'id',
    },
  },
  motherId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'FamilyMember',
      key: 'id',
    },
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
  tableName: 'family_members',
});

// 关联关系
FamilyMember.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(FamilyMember, { foreignKey: 'userId' });

// 自关联
FamilyMember.belongsTo(FamilyMember, { as: 'Father', foreignKey: 'fatherId' });
FamilyMember.belongsTo(FamilyMember, { as: 'Mother', foreignKey: 'motherId' });
FamilyMember.hasMany(FamilyMember, { as: 'Children', foreignKey: 'fatherId' });
FamilyMember.hasMany(FamilyMember, { as: 'ChildrenByMother', foreignKey: 'motherId' });

module.exports = FamilyMember;