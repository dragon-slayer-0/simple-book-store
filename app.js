const { initDb } = require("./helper/mysql");
const express = require("express");
const app = express();
const port = 8080;

// initialize database
initDb();

// setup router
const auth_router = require("./router/auth_router");
const book_router = require("./router/books_router");

app.use(express.json());
app.use("/auth", auth_router.router);
app.use("/books", book_router.router);

// start application
app.listen(port, () => {
    console.log(`App started at port: ${port}`)
});