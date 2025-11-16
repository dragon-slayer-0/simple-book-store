const { Model, DataTypes } = require("sequelize");
const { sequelize } = require("../helper/mysql");

class Book extends Model {}

Book.init({
    title: DataTypes.STRING,
    description: DataTypes.STRING,
    author: DataTypes.STRING,
    isbn: DataTypes.STRING,
    publisher: DataTypes.STRING,
    createdAt: {
        type: DataTypes.DATE,
        field: "created_at",
    },
    createdBy: {
        type: DataTypes.INTEGER,
        field: "created_by",
    },
    updatedAt: {
        type: DataTypes.DATE,
        field: "updated_at"
    },
    updatedBy: {
        type: DataTypes.INTEGER,
        field: "updated_by",
    },
}, {
    sequelize,
    modelName: "books"
});

module.exports = {
    Book
};