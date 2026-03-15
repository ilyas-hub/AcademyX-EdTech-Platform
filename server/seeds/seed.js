// ============================================================
// AcademyX Database Seeder
// Usage: node seeds/seed.js
// ============================================================

require("dotenv").config()
const mongoose = require("mongoose")
const bcrypt = require("bcrypt")

// Models
const User = require("../models/User")
const Profile = require("../models/Profile")
const Course = require("../models/Course")
const Category = require("../models/Category")
const Section = require("../models/Section")
const SubSection = require("../models/Subsection")
const RatingAndReview = require("../models/RatingandReview")
const CourseProgress = require("../models/CourseProgress")

// Seed data
const {
  categories,
  instructors,
  students,
  admins,
  courses,
  reviewTemplates,
} = require("./data")

const { BCRYPT_SALT_ROUNDS } = require("../utils/constants")

// Default password for all seeded users
const DEFAULT_PASSWORD = "AcademyX@123"

// Avatar URL generator using DiceBear API
const getAvatar = (name) =>
  `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=00838f,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300&fontFamily=Arial&fontSize=36`

async function seed() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URL)
    console.log("Connected to MongoDB\n")

    // Hash password once for all users
    const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, BCRYPT_SALT_ROUNDS)

    // ========== 1. CATEGORIES ==========
    console.log("Seeding categories...")
    const categoryDocs = []
    for (const cat of categories) {
      const doc = await Category.create({
        name: cat.name,
        description: cat.description,
        courses: [],
      })
      categoryDocs.push(doc)
    }
    console.log(`  Created ${categoryDocs.length} categories`)

    // Build category lookup by name
    const categoryMap = {}
    categoryDocs.forEach((c) => (categoryMap[c.name] = c))

    // ========== 2. ADMIN USERS ==========
    console.log("Seeding admins...")
    const adminDocs = []
    for (const admin of admins) {
      const profile = await Profile.create({
        gender: admin.gender,
        dateOfBirth: admin.dateOfBirth,
        about: admin.about,
        contactNumber: admin.contactNumber,
      })
      const user = await User.create({
        firstName: admin.firstName,
        lastName: admin.lastName,
        email: admin.email,
        password: hashedPassword,
        accountType: "Admin",
        approved: true,
        additionalDetails: profile._id,
        image: getAvatar(`${admin.firstName} ${admin.lastName}`),
      })
      adminDocs.push(user)
    }
    console.log(`  Created ${adminDocs.length} admins`)

    // ========== 3. INSTRUCTOR USERS ==========
    console.log("Seeding instructors...")
    const instructorDocs = []
    for (const inst of instructors) {
      const profile = await Profile.create({
        gender: inst.gender,
        dateOfBirth: inst.dateOfBirth,
        about: inst.about,
        contactNumber: inst.contactNumber,
      })
      const user = await User.create({
        firstName: inst.firstName,
        lastName: inst.lastName,
        email: inst.email,
        password: hashedPassword,
        accountType: "Instructor",
        approved: true,
        additionalDetails: profile._id,
        image: getAvatar(`${inst.firstName} ${inst.lastName}`),
      })
      instructorDocs.push(user)
    }
    console.log(`  Created ${instructorDocs.length} instructors`)

    // ========== 4. STUDENT USERS ==========
    console.log("Seeding students...")
    const studentDocs = []
    for (const stu of students) {
      const profile = await Profile.create({
        gender: stu.gender,
        dateOfBirth: stu.dateOfBirth,
        about: stu.about,
        contactNumber: stu.contactNumber,
      })
      const user = await User.create({
        firstName: stu.firstName,
        lastName: stu.lastName,
        email: stu.email,
        password: hashedPassword,
        accountType: "Student",
        approved: true,
        additionalDetails: profile._id,
        image: getAvatar(`${stu.firstName} ${stu.lastName}`),
      })
      studentDocs.push(user)
    }
    console.log(`  Created ${studentDocs.length} students`)

    // ========== 5. COURSES WITH SECTIONS & SUBSECTIONS ==========
    console.log("Seeding courses...")
    const courseDocs = []

    for (const courseData of courses) {
      const instructor = instructorDocs[courseData.instructorIndex]
      const category = categoryMap[courseData.category]

      // Create sections and subsections
      const sectionIds = []
      const allSubSectionIds = []

      for (const sectionData of courseData.sections) {
        const subSectionIds = []
        for (const subData of sectionData.subSections) {
          const subSection = await SubSection.create({
            title: subData.title,
            timeDuration: subData.timeDuration,
            description: subData.description,
            videoUrl: subData.videoUrl,
          })
          subSectionIds.push(subSection._id)
          allSubSectionIds.push(subSection._id)
        }

        const section = await Section.create({
          sectionName: sectionData.sectionName,
          subSection: subSectionIds,
        })
        sectionIds.push(section._id)
      }

      // Randomly enroll 4-10 students in each course
      const shuffled = [...studentDocs].sort(() => 0.5 - Math.random())
      const enrollCount = Math.floor(Math.random() * 7) + 4 // 4 to 10
      const enrolledStudents = shuffled.slice(0, enrollCount)
      const enrolledStudentIds = enrolledStudents.map((s) => s._id)

      // Create the course
      const course = await Course.create({
        courseName: courseData.courseName,
        courseDescription: courseData.courseDescription,
        instructor: instructor._id,
        whatYouWillLearn: courseData.whatYouWillLearn,
        courseContent: sectionIds,
        ratingAndReviews: [],
        price: courseData.price,
        thumbnail: courseData.thumbnail,
        tag: courseData.tag,
        category: category._id,
        studentsEnroled: enrolledStudentIds,
        instructions: courseData.instructions,
        status: "Published",
        createdAt: randomDate(new Date(2025, 2, 1), new Date(2026, 1, 28)),
      })

      // Add course to category
      category.courses.push(course._id)

      // Add course to instructor's courses array
      instructor.courses.push(course._id)

      // Add course to enrolled students' courses array and create progress
      for (const student of enrolledStudents) {
        student.courses.push(course._id)

        // Create course progress — randomly complete some videos
        const completedCount = Math.floor(
          Math.random() * (allSubSectionIds.length + 1)
        )
        const completedVideos = [...allSubSectionIds]
          .sort(() => 0.5 - Math.random())
          .slice(0, completedCount)

        const progress = await CourseProgress.create({
          courseID: course._id,
          userId: student._id,
          completedVideos,
        })
        student.courseProgress.push(progress._id)
      }

      courseDocs.push(course)
    }

    // Save updated category docs
    for (const cat of Object.values(categoryMap)) {
      await cat.save()
    }

    // Save updated instructor docs
    for (const inst of instructorDocs) {
      await inst.save()
    }

    // Save updated student docs
    for (const stu of studentDocs) {
      await stu.save()
    }

    console.log(`  Created ${courseDocs.length} courses with sections and subsections`)

    // ========== 6. RATINGS AND REVIEWS ==========
    console.log("Seeding ratings and reviews...")
    let reviewCount = 0

    for (const course of courseDocs) {
      // Each enrolled student has a 60% chance of leaving a review
      const enrolledStudentIds = course.studentsEnroled
      const reviewerIds = enrolledStudentIds.filter(() => Math.random() < 0.6)

      for (const studentId of reviewerIds) {
        const template =
          reviewTemplates[Math.floor(Math.random() * reviewTemplates.length)]

        const review = await RatingAndReview.create({
          user: studentId,
          rating: template.rating,
          review: template.review,
          course: course._id,
        })

        course.ratingAndReviews.push(review._id)
        reviewCount++
      }

      await course.save()
    }
    console.log(`  Created ${reviewCount} ratings and reviews`)

    // ========== SUMMARY ==========
    console.log("\n========================================")
    console.log("  Seeding completed successfully!")
    console.log("========================================")
    console.log(`  Admins:       ${adminDocs.length}`)
    console.log(`  Instructors:  ${instructorDocs.length}`)
    console.log(`  Students:     ${studentDocs.length}`)
    console.log(`  Categories:   ${categoryDocs.length}`)
    console.log(`  Courses:      ${courseDocs.length}`)
    console.log(`  Reviews:      ${reviewCount}`)
    console.log("========================================")
    console.log(`\n  Default password for all users: ${DEFAULT_PASSWORD}`)
    console.log(`  Admin login:  admin@academyx.com`)
    console.log(`  Sample instructor: arjun.mehta@academyx.com`)
    console.log(`  Sample student:    aditya.singh@gmail.com`)
    console.log("========================================\n")

    process.exit(0)
  } catch (error) {
    console.error("Seeding failed:", error)
    process.exit(1)
  }
}

// Helper: generate a random date between two dates
function randomDate(start, end) {
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  )
}

seed()
