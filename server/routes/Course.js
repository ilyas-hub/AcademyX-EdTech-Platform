const express = require("express")
const router = express.Router()

const {
  createCourse,
  getAllCourses,
  getCourseDetails,
  getFullCourseDetails,
  editCourse,
  getInstructorCourses,
  deleteCourse,
} = require("../controllers/Course")

const {
  showAllCategories,
  createCategory,
  deleteCategory,
  categoryPageDetails,
} = require("../controllers/Category")

const {
  createSection,
  updateSection,
  deleteSection,
} = require("../controllers/Section")

const {
  createSubSection,
  updateSubSection,
  deleteSubSection,
} = require("../controllers/Subsection")

const {
  createRating,
  getAverageRating,
  getAllRatingReview,
} = require("../controllers/RatingandReview")

const { updateCourseProgress } = require("../controllers/courseProgress")

const { auth, isInstructor, isStudent, isAdmin } = require("../middleware/auth")

// Course routes (Instructor only)
router.post("/createCourse", auth, isInstructor, createCourse)
router.put("/editCourse", auth, isInstructor, editCourse)
router.delete("/deleteCourse", auth, isInstructor, deleteCourse)
router.get("/getInstructorCourses", auth, isInstructor, getInstructorCourses)

// Section routes (Instructor only)
router.post("/addSection", auth, isInstructor, createSection)
router.put("/updateSection", auth, isInstructor, updateSection)
router.delete("/deleteSection", auth, isInstructor, deleteSection)

// Sub-section routes (Instructor only)
router.post("/addSubSection", auth, isInstructor, createSubSection)
router.put("/updateSubSection", auth, isInstructor, updateSubSection)
router.delete("/deleteSubSection", auth, isInstructor, deleteSubSection)

// Public course routes
router.get("/getAllCourses", getAllCourses)
router.post("/getCourseDetails", getCourseDetails)
router.post("/getFullCourseDetails", auth, getFullCourseDetails)

// Course progress (Student only)
router.post("/updateCourseProgress", auth, isStudent, updateCourseProgress)

// Category routes
router.post("/createCategory", auth, isAdmin, createCategory)
router.delete("/deleteCategory", auth, isAdmin, deleteCategory)
router.get("/showAllCategories", showAllCategories)
router.post("/getCategoryPageDetails", categoryPageDetails)

// Rating and review routes
router.post("/createRating", auth, isStudent, createRating)
router.get("/getAverageRating", getAverageRating)
router.get("/getReviews", getAllRatingReview)

module.exports = router
