const { successResponse } = require("../../../shared/response");
const { roomService } = require("../services");
const STATUS_CODE = require("../../../shared/statusCode");

const getRooms = async (req, res, next) => {
    try {
        const offices = await roomService.getRooms(req.params.officeId);
        return successResponse(res, offices, "Fetched All rooms", STATUS_CODE.OK);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getRooms
}