const express = require("express")
const router = express.Router()
const { auth, isInstructor, isAdmin } = require("../middleware/auth")
const {
  deleteAccount,
  updateProfile,
  getAllUserDetails,
  updateDisplayPicture,
  getEnrolledCourses,
  instructorDashboard,
  adminDashboard,
  getAllUsers,
  adminDeleteUser,
} = require("../controllers/profile")

router.delete("/deleteProfile", auth, deleteAccount)
router.put("/updateProfile", auth, updateProfile)
router.get("/getUserDetails", auth, getAllUserDetails)
router.get("/getEnrolledCourses", auth, getEnrolledCourses)
router.put("/updateDisplayPicture", auth, updateDisplayPicture)
router.get("/instructorDashboard", auth, isInstructor, instructorDashboard)
router.get("/adminDashboard", auth, isAdmin, adminDashboard)
router.get("/getAllUsers", auth, isAdmin, getAllUsers)
router.delete("/adminDeleteUser", auth, isAdmin, adminDeleteUser)

module.exports = router
