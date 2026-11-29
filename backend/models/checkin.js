'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class checkin extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  checkin.init({
    user_id: DataTypes.INTEGER,
    place_id: DataTypes.INTEGER,
    gps_check: DataTypes.BOOLEAN,
    qr_check: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'checkin',
  });
  return checkin;
};