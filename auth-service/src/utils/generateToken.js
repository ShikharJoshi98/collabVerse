const jwt = require("jsonwebtoken");
const serverConfig = require("../config/serverConfig");

const generateToken = (id) => {
    return jwt.sign(
        { id: id },
        serverConfig.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );
};

module.exports = generateToken;