const Profile = require("../models/Profile")
const CourseProgress = require("../models/CourseProgress")
const Course = require("../models/Course")
const User = require("../models/User")
const { uploadImageToCloudinary } = require("../utils/imageUploader")
const mongoose = require("mongoose")
const { convertSecondsToDuration } = require("../utils/secToDuration")
const AppError = require("../utils/AppError")

exports.updateProfile = async (req, res, next) => {
  try {
    const {
      firstName = "",
      lastName = "",
      dateOfBirth = "",
      about = "",
      contactNumber = "",
      gender = "",
    } = req.body
    const id = req.user.id

    const userDetails = await User.findById(id)
    if (!userDetails) {
      return next(new AppError("User not found", 404))
    }

    const profile = await Profile.findById(userDetails.additionalDetails)
    if (!profile) {
      return next(new AppError("Profile not found", 404))
    }

    await User.findByIdAndUpdate(id, { firstName, lastName }, { new: true })

    profile.dateOfBirth = dateOfBirth
    profile.about = about
    profile.contactNumber = contactNumber
    profile.gender = gender
    await profile.save()

    const updatedUserDetails = await User.findById(id)
      .populate("additionalDetails")
      .exec()

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      updatedUserDetails,
    })
  } catch (error) {
    return next(error)
  }
}

exports.deleteAccount = async (req, res, next) => {
  try {
    const id = req.user.id
    const user = await User.findById(id)
    if (!user) {
      return next(new AppError("User not found", 404))
    }

    // Delete associated profile
    await Profile.findByIdAndDelete(user.additionalDetails)

    // Unenroll from courses
    for (const courseId of user.courses) {
      await Course.findByIdAndUpdate(
        courseId,
        { $pull: { studentsEnroled: id } },
        { new: true }
      )
    }

    // Delete course progress records
    await CourseProgress.deleteMany({ userId: id })

    // Delete user
    await User.findByIdAndDelete(id)

    res.status(200).json({
      success: true,
      message: "Account deleted successfully",
    })
  } catch (error) {
    return next(error)
  }
}

exports.getAllUserDetails = async (req, res, next) => {
  try {
    const id = req.user.id
    const userDetails = await User.findById(id)
      .populate("additionalDetails")
      .exec()

    if (!userDetails) {
      return next(new AppError("User not found", 404))
    }

    userDetails.password = undefined

    res.status(200).json({
      success: true,
      message: "User data fetched successfully",
      data: userDetails,
    })
  } catch (error) {
    return next(error)
  }
}

exports.updateDisplayPicture = async (req, res, next) => {
  try {
    if (!req.files || !req.files.displayPicture) {
      return next(new AppError("Display picture is required", 400))
    }

    const displayPicture = req.files.displayPicture
    const userId = req.user.id

    const image = await uploadImageToCloudinary(
      displayPicture,
      process.env.FOLDER_NAME,
      1000,
      1000
    )

    const updatedProfile = await User.findByIdAndUpdate(
      userId,
      { image: image.secure_url },
      { new: true }
    )

    res.status(200).json({
      success: true,
      message: "Display picture updated successfully",
      data: updatedProfile,
    })
  } catch (error) {
    return next(error)
  }
}

exports.getEnrolledCourses = async (req, res, next) => {
  try {
    const userId = req.user.id
    let userDetails = await User.findOne({ _id: userId })
      .populate({
        path: "courses",
        populate: {
          path: "courseContent",
          populate: { path: "subSection" },
        },
      })
      .exec()

    if (!userDetails) {
      return next(new AppError("User not found", 404))
    }

    userDetails = userDetails.toObject()

    for (let i = 0; i < userDetails.courses.length; i++) {
      let totalDurationInSeconds = 0
      let subsectionLength = 0

      for (let j = 0; j < userDetails.courses[i].courseContent.length; j++) {
        totalDurationInSeconds += userDetails.courses[i].courseContent[
          j
        ].subSection.reduce(
          (acc, curr) => acc + (parseInt(curr.timeDuration) || 0),
          0
        )
        userDetails.courses[i].totalDuration =
          convertSecondsToDuration(totalDurationInSeconds)
        subsectionLength +=
          userDetails.courses[i].courseContent[j].subSection.length
      }

      let courseProgressCount = await CourseProgress.findOne({
        courseID: userDetails.courses[i]._id,
        userId,
      })
      courseProgressCount = courseProgressCount?.completedVideos.length || 0

      if (subsectionLength === 0) {
        userDetails.courses[i].progressPercentage = 100
      } else {
        const multiplier = Math.pow(10, 2)
        userDetails.courses[i].progressPercentage =
          Math.round(
            (courseProgressCount / subsectionLength) * 100 * multiplier
          ) / multiplier
      }
    }

    return res.status(200).json({
      success: true,
      data: userDetails.courses,
    })
  } catch (error) {
    return next(error)
  }
}

exports.adminDashboard = async (req, res, next) => {
  try {
    // Total counts
    const totalStudents = await User.countDocuments({ accountType: "Student" })
    const totalInstructors = await User.countDocuments({ accountType: "Instructor" })
    const totalCourses = await Course.countDocuments()
    const Category = require("../models/Category")
    const totalCategories = await Category.countDocuments()

    // All courses with instructor info for revenue/enrollment stats
    const allCourses = await Course.find()
      .populate("instructor", "firstName lastName email")
      .sort({ createdAt: -1 })

    let totalRevenue = 0
    let totalEnrollments = 0

    const courseStats = allCourses.map((course) => {
      const enrolled = course.studentsEnroled?.length || 0
      const revenue = enrolled * (course.price || 0)
      totalRevenue += revenue
      totalEnrollments += enrolled
      return {
        _id: course._id,
        courseName: course.courseName,
        instructor: course.instructor,
        price: course.price,
        studentsEnrolled: enrolled,
        revenue,
        status: course.status,
        createdAt: course.createdAt,
      }
    })

    // Recent users
    const recentUsers = await User.find()
      .select("firstName lastName email accountType image createdAt")
      .sort({ createdAt: -1 })
      .limit(10)

    // Category-wise course count
    const categories = await Category.find().populate("courses")
    const categoryStats = categories.map((cat) => ({
      name: cat.name,
      courseCount: cat.courses?.length || 0,
    }))

    res.status(200).json({
      success: true,
      data: {
        totalStudents,
        totalInstructors,
        totalCourses,
        totalCategories,
        totalRevenue,
        totalEnrollments,
        courseStats,
        recentUsers,
        categoryStats,
      },
    })
  } catch (error) {
    return next(error)
  }
}

exports.getAllUsers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const filter = req.query.filter || "All"
    const skip = (page - 1) * limit

    const query = filter !== "All" ? { accountType: filter } : {}

    const [users, total] = await Promise.all([
      User.find(query)
        .select("firstName lastName email accountType image active createdAt")
        .populate("additionalDetails", "about contactNumber")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      User.countDocuments(query),
    ])

    const totalStudents = await User.countDocuments({ accountType: "Student" })
    const totalInstructors = await User.countDocuments({ accountType: "Instructor" })

    res.status(200).json({
      success: true,
      data: {
        users,
        totalStudents,
        totalInstructors,
        totalUsers: totalStudents + totalInstructors,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    })
  } catch (error) {
    return next(error)
  }
}

exports.adminDeleteUser = async (req, res, next) => {
  try {
    const { userId } = req.body
    if (!userId) {
      return next(new AppError("User ID is required", 400))
    }

    const user = await User.findById(userId)
    if (!user) {
      return next(new AppError("User not found", 404))
    }

    if (user.accountType === "Admin") {
      return next(new AppError("Cannot delete admin accounts", 403))
    }

    // Delete associated profile
    if (user.additionalDetails) {
      await Profile.findByIdAndDelete(user.additionalDetails)
    }

    // Remove user from enrolled courses
    await Course.updateMany(
      { studentsEnroled: userId },
      { $pull: { studentsEnroled: userId } }
    )

    // Delete course progress
    await CourseProgress.deleteMany({ userId })

    // Delete user
    await User.findByIdAndDelete(userId)

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    })
  } catch (error) {
    return next(error)
  }
}

exports.instructorDashboard = async (req, res, next) => {
  try {
    const courseDetails = await Course.find({ instructor: req.user.id })

    const courseData = courseDetails.map((course) => {
      const totalStudentsEnrolled = course.studentsEnroled.length
      const totalAmountGenerated = totalStudentsEnrolled * course.price

      return {
        _id: course._id,
        courseName: course.courseName,
        courseDescription: course.courseDescription,
        totalStudentsEnrolled,
        totalAmountGenerated,
      }
    })

    res.status(200).json({
      success: true,
      courses: courseData,
    })
  } catch (error) {
    return next(error)
  }
}
