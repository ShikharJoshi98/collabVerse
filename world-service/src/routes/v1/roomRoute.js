const express = require("express");
const { roomController } = require("../../controllers");

const router = express.Router();

router.get('/:officeId/rooms',
    roomController.getRooms
)

module.exports = router;