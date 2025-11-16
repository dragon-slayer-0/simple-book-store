const { successResp, failedResp } = require("../helper/responses");
const { request, response } = require("express")
const { User } = require("../model/user_model");
const { createToken, createRefreshToken, verifyToken } = require("../helper/jwt");

class AuthController {

    constructor() {

    }

    async login(req = request, res = response) {
        const email = req.body.email;
        const password = req.body.password;

        try {
            const user = await User.findOne({
                where: {
                    email,
                    password
                }
            });
            
            if (user === null) {
                res.json(failedResp(null, "User or password might be wrong!"));
                return;
            }

            const payload = {
                id: user.id,
                email: user.email,
                role: null,
            };
            const token = createToken(payload, "1h");
            const refreshToken = createRefreshToken(payload, "3h");

            res.json(successResp({
                token,
                refreshToken,
            }, "successfully logged in"));
        } catch (error) {
            console.error("Error when user login: ", error);
            res.json(failedResp(null, "Error when user login"));
        }
    }

    async register(req = request, res = response) {
        const email = req.body.email;
        const password = req.body.password;

        try {
            const newUser = User.build({
                email,
                password,
                createdAt: Date.now(),
                updatedAt: Date.now(),
            });
            await newUser.save();
            
            res.json(successResp({
                "email": email,
            }, "user successfully registered"));
        } catch (error) {
            console.error("Error when registering user: ", error);
            res.json(failedResp(null, "failed to register user"));
        }
    }

    async refresh(req = request, res = response) {
        const currRefreshToken = req.body.refreshToken;

        try {
            const verifiedData = verifyToken(currRefreshToken, true);
            if (!verifiedData || verifiedData instanceof String) {
                res.json(failedResp(null, "Refresh token is invalid!"));
                return;
            }

            const user = await User.findByPk(verifiedData.id);
            if (user === null) {
                res.json(failedResp(null, "User not found!"));
                return;
            }

            const payload = {
                id: user.id,
                email: user.email,
                role: null,
            };
            const token = createToken(payload, "1h");
            const refreshToken = createRefreshToken(payload, "3h");

            res.json(successResp({
                token,
                refreshToken,
            }, "Token refreshed successfully!"));
        } catch (error) {
            console.error("Error when verifying refresh token: ", error);
            res.json(failedResp(null, "Error when verifying refresh token"));
        }
    }

    async verifyToken(req = request, res = response, next) {
        

        next()
    }
}

module.exports = {
    AuthController
}