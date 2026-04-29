const mongoose = require('mongoose');
const serverConfig = require('./serverConfig');
const logger = require('../utils/logger');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(serverConfig.MONGO_URI);
        if (conn.connection.host) {
            logger.info("Auth DB connected successfully");
        }
    } catch (error) {
        logger.error("Error connecting to Auth DB", error);
        process.exit(1);
    }
};

module.exports = connectDB;