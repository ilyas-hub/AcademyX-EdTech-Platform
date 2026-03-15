const jwt = require("jsonwebtoken")
const AppError = require("../utils/AppError")
const { ACCOUNT_TYPE } = require("../utils/constants")
require("dotenv").config()

exports.auth = async (req, res, next) => {
  try {
    let token =
      req.cookies.token ||
      req.body.token ||
      null

    if (!token && req.header("Authorization")) {
      const authHeader = req.header("Authorization")
      if (authHeader.startsWith("Bearer ")) {
        token = authHeader.slice(7)
      }
    }

    if (!token) {
      return next(new AppError("Authentication required. Please log in.", 401))
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return next(new AppError("Invalid token. Please log in again.", 401))
    }
    if (error.name === "TokenExpiredError") {
      return next(new AppError("Token has expired. Please log in again.", 401))
    }
    return next(new AppError("Authentication failed", 401))
  }
}

exports.isStudent = async (req, res, next) => {
  try {
    if (req.user.accountType !== ACCOUNT_TYPE.STUDENT) {
      return next(new AppError("Access denied. Students only.", 403))
    }
    next()
  } catch (error) {
    return next(new AppError("Unable to verify user role", 500))
  }
}

exports.isAdmin = async (req, res, next) => {
  try {
    if (req.user.accountType !== ACCOUNT_TYPE.ADMIN) {
      return next(new AppError("Access denied. Admins only.", 403))
    }
    next()
  } catch (error) {
    return next(new AppError("Unable to verify user role", 500))
  }
}

exports.isInstructor = async (req, res, next) => {
  try {
    if (req.user.accountType !== ACCOUNT_TYPE.INSTRUCTOR) {
      return next(new AppError("Access denied. Instructors only.", 403))
    }
    next()
  } catch (error) {
    return next(new AppError("Unable to verify user role", 500))
  }
}
