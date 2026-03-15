const express = require("express")
const router = express.Router()
const { contactUsController } = require("../controllers/ContactUs")
const { validateContactForm } = require("../middleware/validate")

router.post("/contact", validateContactForm, contactUsController)

module.exports = router
