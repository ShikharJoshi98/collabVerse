const express = require("express");
const officeRoutes = require('./officeRoute');
const roomRoutes = require("./roomRoute");

const router = express.Router();

router.use('/office', officeRoutes);
router.use('/room', roomRoutes)

module.exports = router;