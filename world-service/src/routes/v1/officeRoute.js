const express = require("express");
const { officeController } = require("../../controllers");
const authMiddleware = require('../../middlewares/authMiddleware');

const router = express.Router();

router.post('/create',
    officeController.create
);

router.post('/join',
    authMiddleware,
    officeController.join
)

module.exports = router;