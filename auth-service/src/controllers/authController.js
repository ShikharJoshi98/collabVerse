const { successResponse } = require("../../../shared/response");
const { authService } = require("../services");
const STATUS_CODE = require('../../../shared/statusCode');

const register = async (req, res, next) => {
    try {
        const user = await authService.createUser(req.body);
        return successResponse(res, user, "User created successfully", STATUS_CODE.CREATED);
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const { user, token } = await authService.loginUser(req.body);
        res.cookie(
            "token",
            token,
            {
                httpOnly: true,
                secure: false,
                sameSite: "strict",
                maxAge: 7 * 24 * 60 * 60 * 100
            }
        );
        return successResponse(res, user, "Logged in successfully", STATUS_CODE.OK);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    register,
    login
};