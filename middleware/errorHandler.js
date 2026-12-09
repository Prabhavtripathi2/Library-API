const errorHandler = (err, req, res, next) => {
    console.error(err);

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // MongoDB duplicate key error
    if (err.code === 11000) {
        statusCode = 409;
        message = "Duplicate value already exists";
    }

    // MongoDB validation error
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = "Invalid data provided";
    }

    // MongoDB invalid ObjectId
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID";
    }

    // Hide internal error details in production
    if (process.env.NODE_ENV === "production" && statusCode === 500) {
        message = "Internal Server Error";
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorHandler;