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
      await queryInterface.addConstraint('reviews_reported',
        {
          fields: ['user_id'],
          type: 'foreign key',
          name:'fk_reported_reviews_users',
          references: {
            table: 'Users',
            field: 'id'
          },
          onDelete: 'cascade',
          onUpdate: 'cascade',
          transaction
        }
      );
           await queryInterface.addConstraint('reviews_reported',
        {
          fields: ['review_id'],
          type: 'foreign key',
          name:'fk_reviews_reported_reviews',
          references: {
            table: 'reviews',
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
    await queryInterface.removeConstraint('reviews_reported','fk_reviews_users')
    await queryInterface.removeConstraint('reviews_reported','fk_reviews_reported_reviews')
  }
};
