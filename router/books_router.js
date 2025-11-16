const express = require("express");
const { BookController } = require("../controller/book_controller");

const bookController = new BookController();

const router = express.Router()
.get("/v1", bookController.getAll)
.get("/v1/:id", bookController.getById)
.post("/v1", bookController.create)
.put("/v1/:id", bookController.update)
.delete("/v1/:id", bookController.remove);

module.exports = {
    router
}