const { Model, DataTypes } = require("sequelize");
const { sequelize } = require("../helper/mysql");

class User extends Model {}

User.init({
    firstname: DataTypes.STRING,
    lastname: DataTypes.STRING,
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    createdAt: {
        type: DataTypes.DATE,
        field: "created_at",
    },
    updatedAt: {
        type: DataTypes.DATE,
        field: "updated_at"
    },
}, {
    sequelize,
    modelName: "user"
});

module.exports = {
    User
};