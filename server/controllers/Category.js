const Category = require("../models/Category")
const AppError = require("../utils/AppError")

function getRandomInt(max) {
  return Math.floor(Math.random() * max)
}

exports.createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body
    if (!name) {
      return next(new AppError("Category name is required", 400))
    }

    const existingCategory = await Category.findOne({ name })
    if (existingCategory) {
      return next(new AppError("Category already exists", 409))
    }

    await Category.create({ name, description })

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
    })
  } catch (error) {
    return next(error)
  }
}

exports.deleteCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.body
    if (!categoryId) {
      return next(new AppError("Category ID is required", 400))
    }

    const category = await Category.findById(categoryId)
    if (!category) {
      return next(new AppError("Category not found", 404))
    }

    if (category.courses && category.courses.length > 0) {
      return next(
        new AppError(
          "Cannot delete category with existing courses. Remove courses first.",
          400
        )
      )
    }

    await Category.findByIdAndDelete(categoryId)

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    })
  } catch (error) {
    return next(error)
  }
}

exports.showAllCategories = async (req, res, next) => {
  try {
    const allCategories = await Category.find()

    res.status(200).json({
      success: true,
      data: allCategories,
    })
  } catch (error) {
    return next(error)
  }
}

exports.categoryPageDetails = async (req, res, next) => {
  try {
    const { categoryId } = req.body

    if (!categoryId) {
      return next(new AppError("Category ID is required", 400))
    }

    const selectedCategory = await Category.findById(categoryId)
      .populate({
        path: "courses",
        match: { status: "Published" },
        populate: "ratingAndReviews",
      })
      .exec()

    if (!selectedCategory) {
      return next(new AppError("Category not found", 404))
    }

    if (selectedCategory.courses.length === 0) {
      return res.status(200).json({
        success: true,
        data: {
          selectedCategory,
          differentCategory: null,
          mostSellingCourses: [],
        },
      })
    }

    const categoriesExceptSelected = await Category.find({
      _id: { $ne: categoryId },
    })

    let differentCategory = null
    if (categoriesExceptSelected.length > 0) {
      differentCategory = await Category.findById(
        categoriesExceptSelected[getRandomInt(categoriesExceptSelected.length)]
          ._id
      )
        .populate({
          path: "courses",
          match: { status: "Published" },
        })
        .exec()
    }

    const allCategories = await Category.find()
      .populate({
        path: "courses",
        match: { status: "Published" },
      })
      .exec()

    const allCourses = allCategories.flatMap((category) => category.courses)
    const mostSellingCourses = allCourses
      .sort((a, b) => (b.studentsEnroled?.length || 0) - (a.studentsEnroled?.length || 0))
      .slice(0, 10)

    res.status(200).json({
      success: true,
      data: {
        selectedCategory,
        differentCategory,
        mostSellingCourses,
      },
    })
  } catch (error) {
    return next(error)
  }
}
