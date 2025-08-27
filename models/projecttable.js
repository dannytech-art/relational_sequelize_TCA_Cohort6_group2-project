'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ProjectTable extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models.memberTable, {
        foreignKey: 'memberId',
        as: "All Projects"
      })
    }
  }
  ProjectTable.init({
    id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
    },
    memberId: {
     allowNull: false,
      type:DataTypes.UUID,
      references: "memberTable",
      key: 'id'

    },
    contracts: DataTypes.STRING,
    year: DataTypes.STRING,
    status: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'ProjectTable',
  });
  return ProjectTable;
};