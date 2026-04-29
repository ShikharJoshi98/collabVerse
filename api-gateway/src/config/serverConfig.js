require("dotenv").config();

module.exports = {
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV,
    AUTH_URL: process.env.AUTH_URL,
    CHAT_URL: process.env.CHAT_URL,
    WORLD_URL: process.env.WORLD_URL,
}