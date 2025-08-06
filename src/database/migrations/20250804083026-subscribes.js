'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.createTable('subscribes', {
      subscribeId: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
      },
        email: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      isSubscribe: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
        allowNull: false
      },
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
