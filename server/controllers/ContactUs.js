const { contactUsEmail } = require("../mail/templates/contactFormRes")
const mailSender = require("../utils/mailSender")
const AppError = require("../utils/AppError")

exports.contactUsController = async (req, res, next) => {
  try {
    const { email, firstname, lastname, message, phoneNo, countrycode } = req.body

    if (!email || !firstname || !message) {
      return next(new AppError("Email, name, and message are required", 400))
    }

    await mailSender(
      email,
      "Your data sent successfully",
      contactUsEmail(email, firstname, lastname, message, phoneNo, countrycode)
    )

    return res.status(200).json({
      success: true,
      message: "Contact form submitted successfully",
    })
  } catch (error) {
    return next(error)
  }
}
