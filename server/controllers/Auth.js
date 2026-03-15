const bcrypt = require("bcrypt")
const User = require("../models/User")
const OTP = require("../models/OTP")
const jwt = require("jsonwebtoken")
const otpGenerator = require("otp-generator")
const mailSender = require("../utils/mailSender")
const { passwordUpdated } = require("../mail/templates/passwordUpdate")
const Profile = require("../models/Profile")
const AppError = require("../utils/AppError")
const {
  ACCOUNT_TYPE,
  BCRYPT_SALT_ROUNDS,
  TOKEN_EXPIRY,
  COOKIE_EXPIRY_DAYS,
  OTP_LENGTH,
} = require("../utils/constants")
require("dotenv").config()

exports.signup = async (req, res, next) => {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
      accountType,
      contactNumber,
      otp,
    } = req.body

    if (
      !firstName ||
      !lastName ||
      !email ||
      !password ||
      !confirmPassword ||
      !otp
    ) {
      return next(new AppError("All fields are required", 400))
    }

    if (password !== confirmPassword) {
      return next(new AppError("Password and confirm password do not match", 400))
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return next(new AppError("User already exists. Please sign in to continue.", 409))
    }

    const response = await OTP.find({ email }).sort({ createdAt: -1 }).limit(1)
    if (response.length === 0 || otp !== response[0].otp) {
      return next(new AppError("The OTP is not valid", 400))
    }

    const hashedPassword = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS)

    const approved = accountType === ACCOUNT_TYPE.INSTRUCTOR ? false : true

    const profileDetails = await Profile.create({
      gender: null,
      dateOfBirth: null,
      about: null,
      contactNumber: null,
    })

    const user = await User.create({
      firstName,
      lastName,
      email,
      contactNumber,
      password: hashedPassword,
      accountType,
      approved,
      additionalDetails: profileDetails._id,
      image: "",
    })

    user.password = undefined

    return res.status(201).json({
      success: true,
      user,
      message: "User registered successfully",
    })
  } catch (error) {
    return next(error)
  }
}

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return next(new AppError("Email and password are required", 400))
    }

    const user = await User.findOne({ email }).populate("additionalDetails")

    if (!user) {
      return next(
        new AppError("User is not registered. Please sign up to continue.", 401)
      )
    }

    if (!(await bcrypt.compare(password, user.password))) {
      return next(new AppError("Incorrect password", 401))
    }

    const token = jwt.sign(
      { email: user.email, id: user._id, accountType: user.accountType },
      process.env.JWT_SECRET,
      { expiresIn: TOKEN_EXPIRY }
    )

    user.password = undefined

    const cookieOptions = {
      expires: new Date(
        Date.now() + COOKIE_EXPIRY_DAYS * 24 * 60 * 60 * 1000
      ),
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    }

    res.cookie("token", token, cookieOptions).status(200).json({
      success: true,
      token,
      user,
      message: "Login successful",
    })
  } catch (error) {
    return next(error)
  }
}

exports.sendotp = async (req, res, next) => {
  try {
    const { email } = req.body

    if (!email) {
      return next(new AppError("Email is required", 400))
    }

    const checkUserPresent = await User.findOne({ email })
    if (checkUserPresent) {
      return next(new AppError("User is already registered", 409))
    }

    let otp = otpGenerator.generate(OTP_LENGTH, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    })

    let result = await OTP.findOne({ otp })
    while (result) {
      otp = otpGenerator.generate(OTP_LENGTH, {
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
        specialChars: false,
      })
      result = await OTP.findOne({ otp })
    }

    await OTP.create({ email, otp })

    res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    })
  } catch (error) {
    return next(error)
  }
}

exports.changePassword = async (req, res, next) => {
  try {
    const userDetails = await User.findById(req.user.id)

    if (!userDetails) {
      return next(new AppError("User not found", 404))
    }

    const { oldPassword, newPassword } = req.body

    if (!oldPassword || !newPassword) {
      return next(new AppError("Old password and new password are required", 400))
    }

    const isPasswordMatch = await bcrypt.compare(
      oldPassword,
      userDetails.password
    )
    if (!isPasswordMatch) {
      return next(new AppError("Current password is incorrect", 401))
    }

    const encryptedPassword = await bcrypt.hash(newPassword, BCRYPT_SALT_ROUNDS)
    const updatedUserDetails = await User.findByIdAndUpdate(
      req.user.id,
      { password: encryptedPassword },
      { new: true }
    )

    try {
      await mailSender(
        updatedUserDetails.email,
        "Password for your account has been updated",
        passwordUpdated(
          updatedUserDetails.email,
          `Password updated successfully for ${updatedUserDetails.firstName} ${updatedUserDetails.lastName}`
        )
      )
    } catch (emailError) {
      // Password was updated successfully, email notification failed - not critical
    }

    return res
      .status(200)
      .json({ success: true, message: "Password updated successfully" })
  } catch (error) {
    return next(error)
  }
}
