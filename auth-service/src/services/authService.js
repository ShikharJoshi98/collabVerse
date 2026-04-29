const AppError = require("../../../shared/error/AppError");
const { AuthRepository } = require("../repositories");
const STATUS_CODE = require('../../../shared/statusCode');
const logger = require("../utils/logger");
const generateToken = require("../utils/generateToken");

const authRepository = new AuthRepository();

const createUser = async (data) => {
    try {
        const userExist = await authRepository.findUserByEmail(data.email);
        if (userExist) {
            throw new AppError("User already exits", STATUS_CODE.NOT_FOUND);
        }
        const user = await authRepository.create(data);
        return user;
    } catch (error) {
        logger.error('Error in createUser(auth-service)', error);
        if (error instanceof AppError) {
            throw error;
        }
        throw new AppError("Error creating user", STATUS_CODE.INTERNAL_SERVER_ERROR);
    }
};

const loginUser = async (data) => {
    try {
        const user = await authRepository.findUserByEmail(data.email);
        if (user && (await user.comparePassword(data.password))) {
            const token = generateToken(user._id);
            return { user, token };
        }
        throw new AppError('Invalid Credentials', STATUS_CODE.BAD_REQUEST);
    } catch (error) {
        logger.error('Error in loginUser(auth-service)', error);
        if (error instanceof AppError) {
            throw error;
        }
        throw new AppError("Error logging in user", STATUS_CODE.INTERNAL_SERVER_ERROR);
    }
}

const fetchUser = async (id) => {
    try {
        const user = await authRepository.getById(id);
        return user;
    } catch (error) {
        throw new AppError("Error fetching user", STATUS_CODE.INTERNAL_SERVER_ERROR);
    }
}

module.exports = {
    createUser,
    loginUser,
    fetchUser
};
