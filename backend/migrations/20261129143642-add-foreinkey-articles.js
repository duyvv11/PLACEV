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
      await queryInterface.addConstraint('articles',
        {
          fields: ['user_id'],
          type: 'foreign key',
          name:'fk_acticles_users',
          references: {
            table: 'Users',
            field: 'id'
          },
          onDelete: 'cascade',
          onUpdate: 'cascade',
          transaction
        }
      );
           await queryInterface.addConstraint('articles',
        {
          fields: ['place_id'],
          type: 'foreign key',
          name:'fk_acticles_places',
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
    await queryInterface.removeConstraint('articles','fk_acticles_users')
    await queryInterface.removeConstraint('articles','fk_acticles_places')
  }
};
