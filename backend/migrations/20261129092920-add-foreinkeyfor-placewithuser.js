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
    const transaction = await queryInterface.sequelize.transaction();
    try {
      await queryInterface.addConstraint('placewithusers',
        {
          fields: ['user_id'],
          type: 'foreign key',
          name: 'fk_placewithuser_user',
          references: {
            table: 'Users',
            field: 'id'
          },
          onDelete: 'cascade',
          onUpdate: 'cascade',
          transaction
        }

      );
      await queryInterface.addConstraint('placewithusers',
        {
          fields: ['place_id'],
          type: 'foreign key',
          name: 'fk_placewithuser_place',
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
      await transaction.rollback();
      throw error;
    }

  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    const transaction = await queryInterface.sequelize.transaction();
    try {
      await queryInterface.removeConstraint('placewithusers', 'fk_placewithuser_user',transaction)
      await queryInterface.removeConstraint('placewithusers', 'fk_placewithuser_place',transaction)
      await transaction.commit()
    } catch (error) {
      transaction.rollback()
      throw error
    }


  }
};
