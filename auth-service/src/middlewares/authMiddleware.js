const jwt = require("jsonwebtoken");
const AppError = require("../../../shared/error/AppError");
const STATUS_CODE = require('../../../shared/statusCode');
const serverConfig = require("../config/serverConfig");
const { authService } = require("../services");

const protect = (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return next(new AppError("No Token Provided", STATUS_CODE.UNAUTHORIZED))
        }
        const decoded = jwt.verify(token, serverConfig.JWT_SECRET);

        req.user = await authService.fetchUser(decoded.id);
        next();
    } catch (error) {
        next(error);
    }
}

module.exports = protect