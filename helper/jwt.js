const jwt = require("jsonwebtoken");
const secret = "testsecretlalala";
const refreshSecret = "testsecretlalala2";

const createToken = (payload, expires) => {
    return jwt.sign(payload, secret, {expiresIn: expires});
}

const createRefreshToken = (payload, expires) => {
    return jwt.sign(payload, refreshSecret, {expiresIn: expires});
}

const verifyToken = (token, isRefresh = false) => {
    try {
        const currSecret = (isRefresh) ? refreshSecret : secret;
        const decoded = jwt.verify(token, currSecret);
        return decoded;
    } catch (error) {
        console.error("Token verification error: ", error);
        return null;
    }
}

module.exports = {
    createToken,
    createRefreshToken,
    verifyToken,
}