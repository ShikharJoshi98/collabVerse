const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const serverConfig = require("./config/serverConfig");
const logger = require("./utils/logger");

const app = express();

app.use('/auth-service',
    createProxyMiddleware({
        target: serverConfig.AUTH_URL,
        changeOrigin: true
    })
);

app.use('/chat',
    createProxyMiddleware({
        target: serverConfig.CHAT_URL,
        changeOrigin: true
    })
);

app.use('/world-service',
    createProxyMiddleware({
        target: serverConfig.WORLD_URL,
        changeOrigin: true
    })
);

app.get('/health', (req, res) => {
    res.send("Api Gateway is running ...")
})

app.listen(serverConfig.PORT, () => {
    try {
        logger.info(`Server listening at ${serverConfig.PORT}`);
    } catch (error) {
        logger.error('Unable to start the server', error);
        process.exit(1);
    }
})