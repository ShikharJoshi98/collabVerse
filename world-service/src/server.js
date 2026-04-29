const express = require("express");
const serverConfig = require("./config/serverConfig");
const logger = require("./utils/logger");

const app = express();

app.get('/health', (req, res) => {
    res.send('World Service running ...')
});

app.listen(serverConfig.PORT, () => {
    try {
        logger.info(`Server listening at ${serverConfig.PORT}`);
    } catch (error) {
        logger.error('Unable to start the server', error);
        process.exit(1);
    }
})