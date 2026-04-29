const { z } = require('zod');

const registerSchema = z.object({
    email: z.string().email('Email is required'),
    password: z.string('Password is required')
});

const loginSchema = z.object({
    email: z.string().email('Email is required'),
    password: z.string('Password is required')
});

module.exports = {
    registerSchema,
    loginSchema
}
