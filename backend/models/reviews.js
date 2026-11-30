'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class reviews extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // 1 review thuộc về 1 user duy nhất
      this.belongsTo(models.User)
      // mỗi review thuộc về 1 place 
      this.belongsTo(models.places)
    }
  }
  reviews.init({
    user_id: DataTypes.INTEGER,
    place_id: DataTypes.INTEGER,
    rating: DataTypes.DECIMAL,
    comment: DataTypes.TEXT,
    image: DataTypes.TEXT,
    video: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'reviews',
    tableName:'reviews'
  });
  return reviews;
};