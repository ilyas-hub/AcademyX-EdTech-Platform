const SubSection = require("../models/Subsection")
const CourseProgress = require("../models/CourseProgress")
const AppError = require("../utils/AppError")

exports.updateCourseProgress = async (req, res, next) => {
  try {
    const { courseId, subsectionId } = req.body
    const userId = req.user.id

    if (!courseId || !subsectionId) {
      return next(new AppError("Course ID and subsection ID are required", 400))
    }

    const subsection = await SubSection.findById(subsectionId)
    if (!subsection) {
      return next(new AppError("Invalid subsection", 404))
    }

    let courseProgress = await CourseProgress.findOne({
      courseID: courseId,
      userId,
    })

    if (!courseProgress) {
      return next(new AppError("Course progress does not exist. Please enroll first.", 404))
    }

    if (courseProgress.completedVideos.includes(subsectionId)) {
      return res.status(200).json({
        success: true,
        message: "Subsection already completed",
      })
    }

    courseProgress.completedVideos.push(subsectionId)
    await courseProgress.save()

    return res.status(200).json({
      success: true,
      message: "Course progress updated successfully",
    })
  } catch (error) {
    return next(error)
  }
}
