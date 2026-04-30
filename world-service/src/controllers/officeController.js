const { officeService } = require("../services")
const { successResponse } = require("../../../shared/response");
const STATUS_CODE = require('../../../shared/statusCode');

const create = async (req, res, next) => {
    try {
        const office = await officeService.createOffice(req.body);
        return successResponse(res, office, "Created Office Successfully", STATUS_CODE.CREATED);
    } catch (error) {
        next(error);
    }
}

const join = async (req, res, next) => {
    try {
        const office = await officeService.joinOffice(req.body.passKey, req.user.id);
        return successResponse(res, office, "Joined Office Successfully", STATUS_CODE.OK);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    create,
    join
}