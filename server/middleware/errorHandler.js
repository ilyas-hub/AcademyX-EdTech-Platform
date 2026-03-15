const AppError = require("../utils/AppError")

const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500

  if (err.name === "CastError") {
    err = new AppError(`Invalid ${err.path}: ${err.value}`, 400)
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue).join(", ")
    err = new AppError(`Duplicate value for field: ${field}`, 400)
  }

  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((val) => val.message)
    err = new AppError(`Validation failed: ${messages.join(". ")}`, 400)
  }

  if (err.name === "JsonWebTokenError") {
    err = new AppError("Invalid token. Please log in again.", 401)
  }

  if (err.name === "TokenExpiredError") {
    err = new AppError("Token has expired. Please log in again.", 401)
  }

  if (err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    })
  }

  return res.status(500).json({
    success: false,
    message: "Something went wrong. Please try again later.",
  })
}

module.exports = errorHandler
