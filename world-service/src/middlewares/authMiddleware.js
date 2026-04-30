const jwt = require("jsonwebtoken");
const serverConfig = require("../config/serverConfig");
const AppError = require("../../../shared/error/AppError");
const STATUS_CODE = require('../../../shared/statusCode');

module.exports = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return next(new AppError("No Token Provided", STATUS_CODE.UNAUTHORIZED))
    }

    const decoded = jwt.verify(token, serverConfig.JWT_SECRET);
    req.user = decoded;

    next();
  } catch (error) {
     next(error);
  }
};
