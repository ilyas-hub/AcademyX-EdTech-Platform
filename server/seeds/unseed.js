// ============================================================
// AcademyX Database Unseeder (Cleanup)
// Usage: node seeds/unseed.js
//
// WARNING: This will DELETE all data from the database!
// ============================================================

require("dotenv").config()
const mongoose = require("mongoose")
const readline = require("readline")

// Models
const User = require("../models/User")
const Profile = require("../models/Profile")
const Course = require("../models/Course")
const Category = require("../models/Category")
const Section = require("../models/Section")
const SubSection = require("../models/Subsection")
const RatingAndReview = require("../models/RatingandReview")
const CourseProgress = require("../models/CourseProgress")
const OTP = require("../models/OTP")

async function unseed() {
  // Safety confirmation
  const confirmed = await confirm(
    "\n  WARNING: This will DELETE ALL data from the database.\n  Are you sure? (yes/no): "
  )

  if (confirmed !== "yes") {
    console.log("  Aborted. No data was deleted.\n")
    process.exit(0)
  }

  try {
    await mongoose.connect(process.env.MONGODB_URL)
    console.log("\nConnected to MongoDB\n")

    console.log("Deleting all data...")

    const results = await Promise.all([
      RatingAndReview.deleteMany({}),
      CourseProgress.deleteMany({}),
      SubSection.deleteMany({}),
      Section.deleteMany({}),
      Course.deleteMany({}),
      Category.deleteMany({}),
      User.deleteMany({}),
      Profile.deleteMany({}),
      OTP.deleteMany({}),
    ])

    const labels = [
      "RatingAndReview",
      "CourseProgress",
      "SubSection",
      "Section",
      "Course",
      "Category",
      "User",
      "Profile",
      "OTP",
    ]

    console.log("\n========================================")
    console.log("  Unseed completed!")
    console.log("========================================")
    results.forEach((r, i) => {
      console.log(`  ${labels[i]}: ${r.deletedCount} deleted`)
    })
    console.log("========================================\n")

    process.exit(0)
  } catch (error) {
    console.error("Unseed failed:", error)
    process.exit(1)
  }
}

function confirm(question) {
  // Skip confirmation if --force flag is passed
  if (process.argv.includes("--force")) {
    return Promise.resolve("yes")
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close()
      resolve(answer.trim().toLowerCase())
    })
  })
}

unseed()
