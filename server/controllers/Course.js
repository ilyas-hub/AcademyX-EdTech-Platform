const Course = require("../models/Course")
const Category = require("../models/Category")
const Section = require("../models/Section")
const SubSection = require("../models/Subsection")
const User = require("../models/User")
const { uploadImageToCloudinary } = require("../utils/imageUploader")
const CourseProgress = require("../models/CourseProgress")
const { convertSecondsToDuration } = require("../utils/secToDuration")
const AppError = require("../utils/AppError")
const {
  COURSE_STATUS,
  PAGINATION_DEFAULT_PAGE,
  PAGINATION_DEFAULT_LIMIT,
} = require("../utils/constants")

exports.createCourse = async (req, res, next) => {
  try {
    const userId = req.user.id

    let {
      courseName,
      courseDescription,
      whatYouWillLearn,
      price,
      tag: _tag,
      category,
      status,
      instructions: _instructions,
    } = req.body

    if (!req.files || !req.files.thumbnailImage) {
      return next(new AppError("Thumbnail image is required", 400))
    }
    const thumbnail = req.files.thumbnailImage

    const tag = JSON.parse(_tag)
    const instructions = JSON.parse(_instructions)

    if (
      !courseName ||
      !courseDescription ||
      !whatYouWillLearn ||
      !price ||
      !tag.length ||
      !category ||
      !instructions.length
    ) {
      return next(new AppError("All fields are required", 400))
    }

    if (!status || status === undefined) {
      status = COURSE_STATUS.DRAFT
    }

    const instructorDetails = await User.findById(userId, {
      accountType: "Instructor",
    })

    if (!instructorDetails) {
      return next(new AppError("Instructor details not found", 404))
    }

    const categoryDetails = await Category.findById(category)
    if (!categoryDetails) {
      return next(new AppError("Category not found", 404))
    }

    const thumbnailImage = await uploadImageToCloudinary(
      thumbnail,
      process.env.FOLDER_NAME
    )

    const newCourse = await Course.create({
      courseName,
      courseDescription,
      instructor: instructorDetails._id,
      whatYouWillLearn,
      price,
      tag,
      category: categoryDetails._id,
      thumbnail: thumbnailImage.secure_url,
      status,
      instructions,
    })

    await User.findByIdAndUpdate(
      instructorDetails._id,
      { $push: { courses: newCourse._id } },
      { new: true }
    )

    await Category.findByIdAndUpdate(
      category,
      { $push: { courses: newCourse._id } },
      { new: true }
    )

    res.status(201).json({
      success: true,
      data: newCourse,
      message: "Course created successfully",
    })
  } catch (error) {
    return next(error)
  }
}

exports.editCourse = async (req, res, next) => {
  try {
    const { courseId } = req.body
    const updates = req.body
    const course = await Course.findById(courseId)

    if (!course) {
      return next(new AppError("Course not found", 404))
    }

    if (course.instructor.toString() !== req.user.id) {
      return next(new AppError("You can only edit your own courses", 403))
    }

    if (req.files && req.files.thumbnailImage) {
      const thumbnail = req.files.thumbnailImage
      const thumbnailImage = await uploadImageToCloudinary(
        thumbnail,
        process.env.FOLDER_NAME
      )
      course.thumbnail = thumbnailImage.secure_url
    }

    const protectedFields = [
      "_id",
      "instructor",
      "studentsEnroled",
      "ratingAndReviews",
      "courseContent",
      "createdAt",
    ]
    for (const key in updates) {
      if (updates.hasOwnProperty(key) && !protectedFields.includes(key)) {
        if (key === "tag" || key === "instructions") {
          course[key] = JSON.parse(updates[key])
        } else {
          course[key] = updates[key]
        }
      }
    }

    await course.save()

    const updatedCourse = await Course.findById(courseId)
      .populate({
        path: "instructor",
        populate: { path: "additionalDetails" },
      })
      .populate("category")
      .populate("ratingAndReviews")
      .populate({
        path: "courseContent",
        populate: { path: "subSection" },
      })
      .exec()

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: updatedCourse,
    })
  } catch (error) {
    return next(error)
  }
}

exports.getAllCourses = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || PAGINATION_DEFAULT_PAGE
    const limit = parseInt(req.query.limit) || PAGINATION_DEFAULT_LIMIT
    const skip = (page - 1) * limit

    const totalCourses = await Course.countDocuments({
      status: COURSE_STATUS.PUBLISHED,
    })

    const allCourses = await Course.find(
      { status: COURSE_STATUS.PUBLISHED },
      {
        courseName: true,
        price: true,
        thumbnail: true,
        instructor: true,
        ratingAndReviews: true,
        studentsEnroled: true,
      }
    )
      .populate("instructor")
      .skip(skip)
      .limit(limit)
      .exec()

    return res.status(200).json({
      success: true,
      data: allCourses,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalCourses / limit),
        totalCourses,
        hasMore: page * limit < totalCourses,
      },
    })
  } catch (error) {
    return next(error)
  }
}

exports.getCourseDetails = async (req, res, next) => {
  try {
    const { courseId } = req.body

    if (!courseId) {
      return next(new AppError("Course ID is required", 400))
    }

    const courseDetails = await Course.findOne({ _id: courseId })
      .populate({
        path: "instructor",
        populate: { path: "additionalDetails" },
      })
      .populate("category")
      .populate("ratingAndReviews")
      .populate({
        path: "courseContent",
        populate: {
          path: "subSection",
          select: "-videoUrl",
        },
      })
      .exec()

    if (!courseDetails) {
      return next(new AppError(`Course not found with id: ${courseId}`, 404))
    }

    let totalDurationInSeconds = 0
    courseDetails.courseContent.forEach((content) => {
      content.subSection.forEach((subSection) => {
        const timeDurationInSeconds = parseInt(subSection.timeDuration) || 0
        totalDurationInSeconds += timeDurationInSeconds
      })
    })

    const totalDuration = convertSecondsToDuration(totalDurationInSeconds)

    return res.status(200).json({
      success: true,
      data: {
        courseDetails,
        totalDuration,
      },
    })
  } catch (error) {
    return next(error)
  }
}

exports.getFullCourseDetails = async (req, res, next) => {
  try {
    const { courseId } = req.body
    const userId = req.user.id

    if (!courseId) {
      return next(new AppError("Course ID is required", 400))
    }

    const courseDetails = await Course.findOne({ _id: courseId })
      .populate({
        path: "instructor",
        populate: { path: "additionalDetails" },
      })
      .populate("category")
      .populate("ratingAndReviews")
      .populate({
        path: "courseContent",
        populate: { path: "subSection" },
      })
      .exec()

    if (!courseDetails) {
      return next(new AppError(`Course not found with id: ${courseId}`, 404))
    }

    const courseProgressCount = await CourseProgress.findOne({
      courseID: courseId,
      userId,
    })

    let totalDurationInSeconds = 0
    courseDetails.courseContent.forEach((content) => {
      content.subSection.forEach((subSection) => {
        const timeDurationInSeconds = parseInt(subSection.timeDuration) || 0
        totalDurationInSeconds += timeDurationInSeconds
      })
    })

    const totalDuration = convertSecondsToDuration(totalDurationInSeconds)

    return res.status(200).json({
      success: true,
      data: {
        courseDetails,
        totalDuration,
        completedVideos: courseProgressCount?.completedVideos || [],
      },
    })
  } catch (error) {
    return next(error)
  }
}

exports.getInstructorCourses = async (req, res, next) => {
  try {
    const instructorId = req.user.id

    const instructorCourses = await Course.find({
      instructor: instructorId,
    }).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      data: instructorCourses,
    })
  } catch (error) {
    return next(error)
  }
}

exports.deleteCourse = async (req, res, next) => {
  try {
    const { courseId } = req.body

    const course = await Course.findById(courseId)
    if (!course) {
      return next(new AppError("Course not found", 404))
    }

    if (course.instructor.toString() !== req.user.id) {
      return next(new AppError("You can only delete your own courses", 403))
    }

    // Unenroll students
    const studentsEnrolled = course.studentsEnroled
    for (const studentId of studentsEnrolled) {
      await User.findByIdAndUpdate(studentId, {
        $pull: { courses: courseId },
      })
    }

    // Remove course from category
    await Category.findByIdAndUpdate(course.category, {
      $pull: { courses: courseId },
    })

    // Delete sections and sub-sections
    const courseSections = course.courseContent
    for (const sectionId of courseSections) {
      const section = await Section.findById(sectionId)
      if (section) {
        await SubSection.deleteMany({ _id: { $in: section.subSection } })
      }
      await Section.findByIdAndDelete(sectionId)
    }

    // Delete course progress records
    await CourseProgress.deleteMany({ courseID: courseId })

    // Remove course from instructor's courses list
    await User.findByIdAndUpdate(course.instructor, {
      $pull: { courses: courseId },
    })

    // Delete the course
    await Course.findByIdAndDelete(courseId)

    return res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    })
  } catch (error) {
    return next(error)
  }
}
