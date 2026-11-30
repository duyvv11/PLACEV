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
      await queryInterface.addConstraint('place-categories',
        {
          fields: ['place_id'],
          type: 'foreign key',
          name:'fk_place-categories_places',
          references: {
            table: 'places',
            field: 'id'
          },
          onDelete: 'cascade',
          onUpdate: 'cascade',
          transaction
        }
      );
      await queryInterface.addConstraint('place-categories',
        {
          fields: ['category_id'],
          type: 'foreign key',
          name:'fk_place-categories_categories',
          references: {
            table: 'categories',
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
    await queryInterface.removeConstraint('place-categories','fk_place-categories_places')
    await queryInterface.removeConstraint('place-categories','fk_place-categories_categories')
  }
};
