const { OfficeRepository, RoomRepository } = require("../repositories");
const generatePassKey = require("../utils/generatePassKey");
const layout = require("../config/layoutTemplate");
const AppError = require("../../../shared/error/AppError");
const logger = require("../utils/logger");
const STATUS_CODE = require('../../../shared/statusCode');
const roomService = require("./roomService");

const officeRepository = new OfficeRepository();

const createOffice = async (data) => {
    try {
        const { name, owner, teamSize, layoutTemplate } = data;

        let passKey;
        let exists = false;

        do {
            passKey = generatePassKey();
            const officeExists = await officeRepository.findByPasskey(passKey);

            if (officeExists) {
                exists = true;
            }
            else {
                exists = false;
            }
        } while (exists);

        const office = await officeRepository.create({ name, owner, teamSize, layoutTemplate, passKey });
        const rooms = await roomService.createRooms(layout[layoutTemplate].rooms, office._id);
        
        return office;
    } catch (error) {
        logger.error("Error creating office", error);
        throw new AppError("Error creating office", STATUS_CODE.INTERNAL_SERVER_ERROR);
    }
}

const joinOffice = async (passKey, userId) => {
    try {
        const office = await officeRepository.findByPasskey(passKey);
        
        if (!office) {
            throw new AppError("Invalid passKey", STATUS_CODE.BAD_REQUEST);  
        }
        if (!office.members.includes(userId)) {
            office.members.push(userId);
            await office.save();
        }

        return office;
    } catch (error) {
        logger.error("Error joining office", error);
        if (error instanceof AppError) {
            throw error;
        }
        throw new AppError("Error joining office", STATUS_CODE.INTERNAL_SERVER_ERROR);
    }
}

module.exports = {
    createOffice,
    joinOffice
}