'use strict';
const { v4: uuidv4 } = require('uuid');
const { sequelize } = require('../models');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('membertables', [
      {
        id: uuidv4(),
        firstName: 'Obinna',
        companyName: 'dan-footie-world',
        service: 'sells shoe',
        companyLocation: '12 mile2',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Users', null, {});
  },
};