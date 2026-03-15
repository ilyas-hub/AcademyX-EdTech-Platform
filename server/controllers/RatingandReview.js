const RatingAndReview = require("../models/RatingandReview")
const Course = require("../models/Course")
const mongoose = require("mongoose")
const AppError = require("../utils/AppError")

exports.createRating = async (req, res, next) => {
  try {
    const userId = req.user.id
    const { rating, review, courseId } = req.body

    if (!rating || !review || !courseId) {
      return next(new AppError("Rating, review, and course ID are required", 400))
    }

    if (rating < 1 || rating > 5) {
      return next(new AppError("Rating must be between 1 and 5", 400))
    }

    const courseDetails = await Course.findOne({
      _id: courseId,
      studentsEnroled: { $elemMatch: { $eq: userId } },
    })

    if (!courseDetails) {
      return next(new AppError("You must be enrolled in this course to review it", 403))
    }

    const alreadyReviewed = await RatingAndReview.findOne({
      user: userId,
      course: courseId,
    })

    if (alreadyReviewed) {
      return next(new AppError("You have already reviewed this course", 409))
    }

    const ratingReview = await RatingAndReview.create({
      rating,
      review,
      course: courseId,
      user: userId,
    })

    await Course.findByIdAndUpdate(courseId, {
      $push: { ratingAndReviews: ratingReview._id },
    })

    return res.status(201).json({
      success: true,
      message: "Rating and review created successfully",
      ratingReview,
    })
  } catch (error) {
    return next(error)
  }
}

exports.getAverageRating = async (req, res, next) => {
  try {
    const courseId = req.body.courseId

    if (!courseId) {
      return next(new AppError("Course ID is required", 400))
    }

    const result = await RatingAndReview.aggregate([
      {
        $match: {
          course: new mongoose.Types.ObjectId(courseId),
        },
      },
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
        },
      },
    ])

    if (result.length > 0) {
      return res.status(200).json({
        success: true,
        averageRating: result[0].averageRating,
      })
    }

    return res.status(200).json({ success: true, averageRating: 0 })
  } catch (error) {
    return next(error)
  }
}

exports.getAllRatingReview = async (req, res, next) => {
  try {
    const allReviews = await RatingAndReview.find({})
      .sort({ rating: "desc" })
      .populate({
        path: "user",
        select: "firstName lastName email image",
      })
      .populate({
        path: "course",
        select: "courseName",
      })
      .exec()

    res.status(200).json({
      success: true,
      data: allReviews,
    })
  } catch (error) {
    return next(error)
  }
}
