const User = require("../models/User")
const mailSender = require("../utils/mailSender")
const bcrypt = require("bcrypt")
const crypto = require("crypto")
const AppError = require("../utils/AppError")
const { BCRYPT_SALT_ROUNDS, PASSWORD_RESET_EXPIRY_MS } = require("../utils/constants")

exports.resetPasswordToken = async (req, res, next) => {
  try {
    const { email } = req.body

    if (!email) {
      return next(new AppError("Email is required", 400))
    }

    const user = await User.findOne({ email })
    if (!user) {
      return next(new AppError("No account found with this email address", 404))
    }

    const token = crypto.randomBytes(20).toString("hex")

    await User.findOneAndUpdate(
      { email },
      {
        token,
        resetPasswordExpires: Date.now() + PASSWORD_RESET_EXPIRY_MS,
      },
      { new: true }
    )

    const url = `${process.env.FRONTEND_URL || "http://localhost:3000"}/update-password/${token}`

    await mailSender(
      email,
      "Password Reset",
      `Your link for password reset is ${url}. This link is valid for 1 hour. Please click this url to reset your password.`
    )

    res.status(200).json({
      success: true,
      message: "Password reset email sent successfully. Please check your inbox.",
    })
  } catch (error) {
    return next(error)
  }
}

exports.resetPassword = async (req, res, next) => {
  try {
    const { password, confirmPassword, token } = req.body

    if (!password || !confirmPassword || !token) {
      return next(new AppError("All fields are required", 400))
    }

    if (confirmPassword !== password) {
      return next(new AppError("Password and confirm password do not match", 400))
    }

    const userDetails = await User.findOne({ token })
    if (!userDetails) {
      return next(new AppError("Invalid or expired reset token", 400))
    }

    if (userDetails.resetPasswordExpires < Date.now()) {
      return next(new AppError("Reset token has expired. Please request a new one.", 403))
    }

    const encryptedPassword = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS)

    await User.findOneAndUpdate(
      { token },
      {
        password: encryptedPassword,
        token: null,
        resetPasswordExpires: null,
      },
      { new: true }
    )

    res.status(200).json({
      success: true,
      message: "Password reset successful",
    })
  } catch (error) {
    return next(error)
  }
}
