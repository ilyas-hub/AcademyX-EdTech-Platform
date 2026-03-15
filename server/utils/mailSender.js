const nodemailer = require("nodemailer")

const mailSender = async (email, title, body) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
      secure: false,
    })

    const info = await transporter.sendMail({
      from: `"AcademyX" <${process.env.MAIL_USER}>`,
      to: email,
      subject: title,
      html: body,
    })

    return info
  } catch (error) {
    throw new Error(`Failed to send email: ${error.message}`)
  }
}

module.exports = mailSender
