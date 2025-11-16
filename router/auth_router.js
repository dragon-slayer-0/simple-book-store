const express = require("express");
const { AuthController } = require("../controller/auth_controller");

const authController = new AuthController();

const router = express.Router()
.get("/v1/login", authController.login)
.get("/v1/register", authController.register)
.get("/v1/refresh", authController.refresh);

module.exports = {
    router
}