const express = require("express")
const router = express.Router()

const {
  login,
  signup,
  sendotp,
  changePassword,
} = require("../controllers/Auth")
const {
  resetPasswordToken,
  resetPassword,
} = require("../controllers/resetPassword")

const { auth } = require("../middleware/auth")
const { validateSignup, validateLogin } = require("../middleware/validate")

// Authentication routes
router.post("/login", validateLogin, login)
router.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  })
  return res.status(200).json({ success: true, message: "Logged out" })
})
router.post("/signup", validateSignup, signup)
router.post("/sendotp", sendotp)
router.post("/changepassword", auth, changePassword)

// Password reset routes
router.post("/reset-password-token", resetPasswordToken)
router.post("/reset-password", resetPassword)

module.exports = router
