const AppError = require("../../../shared/error/AppError");
const { RoomRepository } = require("../repositories");
const logger = require("../utils/logger");
const STATUS_CODE = require('../../../shared/statusCode');

const roomRepository = new RoomRepository();

const createRooms = async (layout, officeId) => {
    try {
        const rooms = await roomRepository.createRooms(layout, officeId);
        return rooms;
    } catch (error) {
        logger.error("Error creating rooms", error);
        throw new AppError("Error creating rooms", STATUS_CODE.INTERNAL_SERVER_ERROR);
    }
}

const getRooms = async (officeId) => {
    try {
        const rooms = await roomRepository.findRooms(officeId);
        return rooms;
    } catch (error) {
        logger.error("Error getting rooms", error);
        throw new AppError("Error getting rooms", STATUS_CODE.INTERNAL_SERVER_ERROR);
    }
}

module.exports = {
    createRooms,
    getRooms
}