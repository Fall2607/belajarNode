'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const data = [
      { name: 'Teman' },
      { name: 'Keluarga' },
      { name: 'Kerja' },
    ].map(al => {
      al.createdAt = al.updatedAt = new Date();
      return al;
    })
    await queryInterface.bulkInsert('Groups', data);
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete('Groups', null, { truncate: true, cascade: false, restartIdentity: true });
  }
};
