'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class place - categories extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  place - categories.init({
    place_id: DataTypes.INTEGER,
    category_id: DataTypes.INTEGER,
    is_primary: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'place-categories',
  });
  return place - categories;
};