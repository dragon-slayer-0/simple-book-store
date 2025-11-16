const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
    dialect: "mariadb",
    host: "127.0.0.1",
    port: 3306,
    database: "bookstore",
    username: "root",
    password: "admin",
});

const initDb = async () => {
    try {
        await sequelize.authenticate();
        console.log("Database connection established successfully!");
        await sequelize.sync({ force: false });
        console.log("Database & tables sync success!");
    } catch (error) {
        console.error("Problem with database connection: ", error);
    }
}

module.exports = {
    sequelize,
    initDb
}