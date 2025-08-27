'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class memberTable extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.hasMany(models.ProjectTable, {
        foreignKey: 'memberId',
        as: "all project"
      })
    }
  }
  memberTable.init({
    id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
      },
    firstName: DataTypes.STRING,
    companyName: DataTypes.STRING,
    service: DataTypes.STRING,
    companyLocation: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'memberTable',
  });
  return memberTable;
};