'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class daily_user_activities extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // 1 ngày hoạt động thuộc về 1 User duy nhất
      this.belongsTo(models.User)
    }
  }
  daily_user_activities.init({
    checkin: DataTypes.INTEGER,
    reviews: DataTypes.INTEGER,
    user_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'daily_user_activities',
  });
  return daily_user_activities;
};