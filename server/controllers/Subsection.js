const Section = require("../models/Section")
const SubSection = require("../models/Subsection")
const { uploadImageToCloudinary } = require("../utils/imageUploader")
const AppError = require("../utils/AppError")

exports.createSubSection = async (req, res, next) => {
  try {
    const { sectionId, title, description } = req.body

    if (!req.files || !req.files.video) {
      return next(new AppError("Video file is required", 400))
    }
    const video = req.files.video

    if (!sectionId || !title || !description) {
      return next(new AppError("All fields are required", 400))
    }

    const uploadDetails = await uploadImageToCloudinary(
      video,
      process.env.FOLDER_NAME
    )

    const subSectionDetails = await SubSection.create({
      title,
      timeDuration: `${uploadDetails.duration}`,
      description,
      videoUrl: uploadDetails.secure_url,
    })

    const updatedSection = await Section.findByIdAndUpdate(
      sectionId,
      { $push: { subSection: subSectionDetails._id } },
      { new: true }
    ).populate("subSection")

    return res.status(201).json({
      success: true,
      data: updatedSection,
      message: "Sub-section created successfully",
    })
  } catch (error) {
    return next(error)
  }
}

exports.updateSubSection = async (req, res, next) => {
  try {
    const { sectionId, subSectionId, title, description } = req.body
    const subSection = await SubSection.findById(subSectionId)

    if (!subSection) {
      return next(new AppError("Sub-section not found", 404))
    }

    if (title !== undefined) {
      subSection.title = title
    }

    if (description !== undefined) {
      subSection.description = description
    }

    if (req.files && req.files.video !== undefined) {
      const video = req.files.video
      const uploadDetails = await uploadImageToCloudinary(
        video,
        process.env.FOLDER_NAME
      )
      subSection.videoUrl = uploadDetails.secure_url
      subSection.timeDuration = `${uploadDetails.duration}`
    }

    await subSection.save()

    const updatedSection = await Section.findById(sectionId).populate(
      "subSection"
    )

    return res.status(200).json({
      success: true,
      message: "Sub-section updated successfully",
      data: updatedSection,
    })
  } catch (error) {
    return next(error)
  }
}

exports.deleteSubSection = async (req, res, next) => {
  try {
    const { subSectionId, sectionId } = req.body

    if (!subSectionId || !sectionId) {
      return next(new AppError("Sub-section ID and section ID are required", 400))
    }

    await Section.findByIdAndUpdate(sectionId, {
      $pull: { subSection: subSectionId },
    })

    const subSection = await SubSection.findByIdAndDelete(subSectionId)

    if (!subSection) {
      return next(new AppError("Sub-section not found", 404))
    }

    const updatedSection = await Section.findById(sectionId).populate(
      "subSection"
    )

    return res.status(200).json({
      success: true,
      message: "Sub-section deleted successfully",
      data: updatedSection,
    })
  } catch (error) {
    return next(error)
  }
}
