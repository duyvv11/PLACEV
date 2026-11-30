'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    const transaction =await queryInterface.sequelize.transaction();
    try {
      await queryInterface.addConstraint('saved_places',
        {
          fields: ['user_id'],
          type: 'foreign key',
          name:'fk_saved_place_user',
          references: {
            table: 'Users',
            field: 'id'
          },
          onDelete: 'cascade',
          onUpdate: 'cascade',
          transaction
        }
      );
      await queryInterface.addConstraint('saved_places',
        {
          fields: ['place_id'],
          type: 'foreign key',
          name:'fk_saved_place_place',
          references: {
            table: 'places',
            field: 'id'
          },
          onDelete: 'cascade',
          onUpdate: 'cascade',
          transaction
        }
      );
      await transaction.commit()
    } catch (error) {
      await transaction.rollback()
      throw error
    }
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.removeConstraint('saved_place','fk_saved_place_user')
    await queryInterface.removeConstraint('saved_place','fk_saved_place_place')
  }
};
