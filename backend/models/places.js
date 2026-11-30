'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class places extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // Một places có thể có nhiều chủ (đồng sở hữu) hoặc có thể phân vai trò với Place ví dụ quản lý
      this.belongsToMany(models.User,{through:models.place_with_users,
        foreignKey:'place_id',
        otherKey:'user_id',
        as:'usersplace'
      }),
      // 1 Place có thể được thích bởi nhiều User
      this.belongsToMany(models.User,{through:models.saved_place,
        foreignKey:'place_id',
        otherKey:'user_id',
        as:'savedplacebyUser'
      })
      //1 Place có thể nằm trong nhiều bài viết
      this.hasMany(models.articles,{
        foreignKey:'place_id'
      })
      //1 Place có thể được nhiều user checkin
      this.belongsToMany(models.User,{through:models.checkin,
        foreignKey:'place_id',
        otherKey:'user_id',
        as:'checkinByusers'
      })
      // 1 Place có thể có nhiểu review
      this.hasMany(models.reviews,{
        foreinKey:'place_id'
      })
      // 1 place có thể có nhiều nhiều category
      this.belongsToMany(models.categories,{through:models.place_categories,
        foreignKey:'place_id',
        otherKey:'category_id',
        as:'placeofcategories'
      })
    }
  }
  places.init({
    name: DataTypes.STRING,
    adress: DataTypes.STRING,
    images: DataTypes.TEXT,
    description: DataTypes.STRING,
    QrCheck: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'places',
    tableName:'places'
  });
  return places;
};