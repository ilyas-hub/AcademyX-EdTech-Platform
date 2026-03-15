const Section = require("../models/Section")
const Course = require("../models/Course")
const SubSection = require("../models/Subsection")
const AppError = require("../utils/AppError")

exports.createSection = async (req, res, next) => {
  try {
    const { sectionName, courseId } = req.body

    if (!sectionName || !courseId) {
      return next(new AppError("Section name and course ID are required", 400))
    }

    const course = await Course.findById(courseId)
    if (!course) {
      return next(new AppError("Course not found", 404))
    }

    if (course.instructor.toString() !== req.user.id) {
      return next(
        new AppError("You can only add sections to your own courses", 403)
      )
    }

    const newSection = await Section.create({ sectionName })

    const updatedCourse = await Course.findByIdAndUpdate(
      courseId,
      { $push: { courseContent: newSection._id } },
      { new: true }
    )
      .populate({
        path: "courseContent",
        populate: { path: "subSection" },
      })
      .exec()

    res.status(201).json({
      success: true,
      message: "Section created successfully",
      updatedCourse,
    })
  } catch (error) {
    return next(error)
  }
}

exports.updateSection = async (req, res, next) => {
  try {
    const { sectionName, sectionId, courseId } = req.body

    if (!sectionName || !sectionId) {
      return next(
        new AppError("Section name and section ID are required", 400)
      )
    }

    await Section.findByIdAndUpdate(
      sectionId,
      { sectionName },
      { new: true }
    )

    const course = await Course.findById(courseId)
      .populate({
        path: "courseContent",
        populate: { path: "subSection" },
      })
      .exec()

    res.status(200).json({
      success: true,
      message: "Section updated successfully",
      data: course,
    })
  } catch (error) {
    return next(error)
  }
}

exports.deleteSection = async (req, res, next) => {
  try {
    const { sectionId, courseId } = req.body

    if (!sectionId || !courseId) {
      return next(
        new AppError("Section ID and course ID are required", 400)
      )
    }

    await Course.findByIdAndUpdate(courseId, {
      $pull: { courseContent: sectionId },
    })

    const section = await Section.findById(sectionId)
    if (!section) {
      return next(new AppError("Section not found", 404))
    }

    await SubSection.deleteMany({ _id: { $in: section.subSection } })
    await Section.findByIdAndDelete(sectionId)

    const course = await Course.findById(courseId)
      .populate({
        path: "courseContent",
        populate: { path: "subSection" },
      })
      .exec()

    res.status(200).json({
      success: true,
      message: "Section deleted successfully",
      data: course,
    })
  } catch (error) {
    return next(error)
  }
}
