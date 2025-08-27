'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('projectTables', 'memberId', {
      type: Sequelize.UUID,
      allowNull: false,
      references:{
        model:"memberTables",
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });
  },
  down: async (queryInterface, Sequelize) => {
    await query,Interface.removeColumn('projectTables', 'memberId');
  },
}