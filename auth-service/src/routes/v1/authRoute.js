const express = require("express");
const { authController } = require("../../controllers");
const { validate } = require("../../middlewares/validateMiddleware");
const { authSchema } = require("../../../../shared/validation");

const router = express.Router();

router.post('/register',
    validate(authSchema.registerSchema),
    authController.register
);

router.post('/login',
    validate(authSchema.loginSchema),
    authController.login    
)

module.exports = router;