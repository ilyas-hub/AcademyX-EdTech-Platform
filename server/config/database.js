const mongoose = require("mongoose")
require("dotenv").config()

const { MONGODB_URL } = process.env

exports.connect = () => {
  mongoose
    .connect(MONGODB_URL)
    .then(() => {
      console.log("Database connected successfully")
    })
    .catch((err) => {
      console.error("Database connection failed:", err.message)
      process.exit(1)
    })
}
