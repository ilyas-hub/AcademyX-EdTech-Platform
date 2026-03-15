const { instance } = require("../config/razorpay")
const Course = require("../models/Course")
const crypto = require("crypto")
const User = require("../models/User")
const mailSender = require("../utils/mailSender")
const mongoose = require("mongoose")
const {
  courseEnrollmentEmail,
} = require("../mail/templates/courseEnrollmentEmail")
const { paymentSuccessEmail } = require("../mail/templates/paymentSuccessEmail")
const CourseProgress = require("../models/CourseProgress")
const AppError = require("../utils/AppError")

exports.capturePayment = async (req, res, next) => {
  try {
    const { courses } = req.body
    const userId = req.user.id

    if (!courses || courses.length === 0) {
      return next(new AppError("Please provide course IDs", 400))
    }

    let total_amount = 0

    for (const course_id of courses) {
      const course = await Course.findById(course_id)

      if (!course) {
        return next(new AppError(`Course not found: ${course_id}`, 404))
      }

      const uid = new mongoose.Types.ObjectId(userId)
      if (course.studentsEnroled.includes(uid)) {
        return next(new AppError("You are already enrolled in this course", 400))
      }

      total_amount += course.price
    }

    const options = {
      amount: total_amount * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    }

    const paymentResponse = await instance.orders.create(options)

    res.status(200).json({
      success: true,
      data: paymentResponse,
    })
  } catch (error) {
    return next(error)
  }
}

exports.verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, courses } =
      req.body
    const userId = req.user.id

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature ||
      !courses ||
      !userId
    ) {
      return next(new AppError("Payment verification failed. Missing details.", 400))
    }

    const body = razorpay_order_id + "|" + razorpay_payment_id

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(body.toString())
      .digest("hex")

    if (expectedSignature !== razorpay_signature) {
      return next(new AppError("Payment signature verification failed", 400))
    }

    await enrollStudents(courses, userId)

    return res.status(200).json({
      success: true,
      message: "Payment verified and enrollment successful",
    })
  } catch (error) {
    return next(error)
  }
}

exports.sendPaymentSuccessEmail = async (req, res, next) => {
  try {
    const { orderId, paymentId, amount } = req.body
    const userId = req.user.id

    if (!orderId || !paymentId || !amount) {
      return next(new AppError("Please provide all payment details", 400))
    }

    const enrolledStudent = await User.findById(userId)

    if (!enrolledStudent) {
      return next(new AppError("User not found", 404))
    }

    await mailSender(
      enrolledStudent.email,
      "Payment Received",
      paymentSuccessEmail(
        `${enrolledStudent.firstName} ${enrolledStudent.lastName}`,
        amount / 100,
        orderId,
        paymentId
      )
    )

    return res.status(200).json({
      success: true,
      message: "Payment success email sent",
    })
  } catch (error) {
    return next(error)
  }
}

const enrollStudents = async (courses, userId) => {
  if (!courses || !userId) {
    throw new AppError("Course IDs and user ID are required", 400)
  }

  for (const courseId of courses) {
    const enrolledCourse = await Course.findOneAndUpdate(
      { _id: courseId },
      { $push: { studentsEnroled: userId } },
      { new: true }
    )

    if (!enrolledCourse) {
      throw new AppError(`Course not found: ${courseId}`, 404)
    }

    const courseProgress = await CourseProgress.create({
      courseID: courseId,
      userId,
      completedVideos: [],
    })

    await User.findByIdAndUpdate(
      userId,
      {
        $push: {
          courses: courseId,
          courseProgress: courseProgress._id,
        },
      },
      { new: true }
    )

    const enrolledStudent = await User.findById(userId)

    try {
      await mailSender(
        enrolledStudent.email,
        `Successfully Enrolled into ${enrolledCourse.courseName}`,
        courseEnrollmentEmail(
          enrolledCourse.courseName,
          `${enrolledStudent.firstName} ${enrolledStudent.lastName}`
        )
      )
    } catch (emailError) {
      // Enrollment succeeded, email notification failed - not critical
    }
  }
}
