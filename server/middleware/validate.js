const AppError = require("../utils/AppError")

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

const validatePassword = (password) => {
  if (!password || typeof password !== "string") return false
  return password.length >= 8
}

const validateRequiredFields = (fields) => {
  return (req, res, next) => {
    const missingFields = []
    for (const field of fields) {
      if (
        req.body[field] === undefined ||
        req.body[field] === null ||
        req.body[field] === ""
      ) {
        missingFields.push(field)
      }
    }
    if (missingFields.length > 0) {
      return next(
        new AppError(
          `Missing required fields: ${missingFields.join(", ")}`,
          400
        )
      )
    }
    next()
  }
}

const validateSignup = (req, res, next) => {
  const { firstName, lastName, email, password, confirmPassword, otp } =
    req.body

  if (!firstName || !lastName || !email || !password || !confirmPassword || !otp) {
    return next(new AppError("All fields are required", 400))
  }

  // Trim whitespace from email
  req.body.email = email.trim()

  if (!validateEmail(req.body.email)) {
    return next(new AppError("Please provide a valid email address", 400))
  }

  if (!validatePassword(password)) {
    return next(
      new AppError("Password must be at least 8 characters long", 400)
    )
  }

  if (password !== confirmPassword) {
    return next(new AppError("Password and confirm password do not match", 400))
  }

  next()
}

const validateLogin = (req, res, next) => {
  const { email, password } = req.body

  if (!email || !password) {
    return next(new AppError("Email and password are required", 400))
  }

  // Trim whitespace from email
  req.body.email = email.trim()

  if (!validateEmail(req.body.email)) {
    return next(new AppError("Please provide a valid email address", 400))
  }

  next()
}

const validateContactForm = (req, res, next) => {
  const { email, firstname, message } = req.body

  if (!email || !firstname || !message) {
    return next(
      new AppError("Email, name, and message are required", 400)
    )
  }

  if (!validateEmail(email)) {
    return next(new AppError("Please provide a valid email address", 400))
  }

  next()
}

module.exports = {
  validateEmail,
  validatePassword,
  validateRequiredFields,
  validateSignup,
  validateLogin,
  validateContactForm,
}
