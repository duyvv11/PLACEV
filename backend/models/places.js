'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Places extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Places.init({
    name: DataTypes.STRING,
    adress: DataTypes.STRING,
    images: DataTypes.TEXT,
    description: DataTypes.STRING,
    QrCheck: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Places',
  });
  return Places;
};