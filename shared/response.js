const successResponse = (res, data, message, statusCode) => {
    return res
        .status(statusCode || 200)
        .json({
            success: true,
            data,
            message: message
        });
}

module.exports = {
    successResponse
}