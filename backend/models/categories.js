'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class categories extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // 1 category có thể là của nhiều place
      this.belongsToMany(models.places,{through:models.place_categories,
        foreignKey:'category_id',
        otherKey:'place_id',
        as:'places'
      })
    }
  }
  categories.init({
    name: DataTypes.STRING,
    description: DataTypes.TEXT,
    image: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'categories',
  });
  return categories;
};