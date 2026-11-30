'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // một User có thể có nhiều Place (đồng sở hữu hoặc phân vai trò như quản lý)
      // User quan hệ n-n với Place qua bảng trung gian là PlaceWithUser
      this.belongsToMany(models.places,{through:models.place_with_users,
        foreignKey:'user_id',
        otherKey:'place_id',
        as:'userbyplaces'
      }
      ),
      // 1 user có thể có nhiều địa điểm yêu thích 
      this.belongsToMany(models.places,{through:models.saved_place,
        foreignKey:'user_id',
        otherKey:'place_id',
        as:'savedplacebyUser'
      }
      ),
      // 1 user có thể có nhiều ngày hoạt động
      this.hasMany(models.daily_user_activities,{
        foreignKey:'user_id'
      }
      ),
      // một user có thể có nhiều article
      this.hasMany(models.articles,{
        foreignKey:'user_id'
      }
      )
      // một user có thể checkin nhiều địa điểm 
      this.belongsToMany(models.places,{through:models.checkin,
        foreignKey:'user_id',
        otherKey:'place_id',
        as:'checkplacesbyUser'
      })
      // một user có thể có nhiều reviews
      this.hasMany(models.reviews,{
        foreignKey:'user_id'
      })
    }
  }
  User.init({
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phone: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING
      },
      adress: {
        type: DataTypes.STRING
      },
      avatar: {
        type: DataTypes.STRING
      }
  }, {
    sequelize,
    modelName: 'User',
    tableName:'Users'
  });
  return User;
};