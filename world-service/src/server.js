const express = require("express");
const cookieParser = require("cookie-parser");
const serverConfig = require("./config/serverConfig");
const logger = require("./utils/logger");
const errorHandler = require("../../shared/error/errorHandler");
const connectDB = require("./config/db");
const apiRoutes = require('./routes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

connectDB();

app.get('/health', (req, res) => {
    res.send('World Service running ...')
});

app.use('/api', apiRoutes);

app.use(errorHandler);

app.listen(serverConfig.PORT, () => {
    try {
        logger.info(`Server listening at ${serverConfig.PORT}`);
    } catch (error) {
        logger.error('Unable to start the server', error);
        process.exit(1);
    }
})