const errorHandler = require("../middleware/errorHandler")
const AppError = require("../utils/AppError")

const mockResponse = () => {
  const res = {}
  res.status = jest.fn().mockReturnValue(res)
  res.json = jest.fn().mockReturnValue(res)
  return res
}

describe("Error Handler Middleware", () => {
  test("handles operational AppError", () => {
    const err = new AppError("Not found", 404)
    const res = mockResponse()

    errorHandler(err, {}, res, jest.fn())

    expect(res.status).toHaveBeenCalledWith(404)
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Not found",
    })
  })

  test("handles CastError (invalid MongoDB ID)", () => {
    const err = { name: "CastError", path: "_id", value: "invalid" }
    const res = mockResponse()

    errorHandler(err, {}, res, jest.fn())

    expect(res.status).toHaveBeenCalledWith(400)
  })

  test("handles duplicate key error", () => {
    const err = { code: 11000, keyValue: { email: "test@test.com" } }
    const res = mockResponse()

    errorHandler(err, {}, res, jest.fn())

    expect(res.status).toHaveBeenCalledWith(400)
  })

  test("handles ValidationError", () => {
    const err = {
      name: "ValidationError",
      errors: {
        email: { message: "Email is required" },
      },
    }
    const res = mockResponse()

    errorHandler(err, {}, res, jest.fn())

    expect(res.status).toHaveBeenCalledWith(400)
  })

  test("handles JWT errors", () => {
    const err = { name: "JsonWebTokenError" }
    const res = mockResponse()

    errorHandler(err, {}, res, jest.fn())

    expect(res.status).toHaveBeenCalledWith(401)
  })

  test("handles unknown errors with 500", () => {
    const err = new Error("Unknown error")
    const res = mockResponse()

    errorHandler(err, {}, res, jest.fn())

    expect(res.status).toHaveBeenCalledWith(500)
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Something went wrong. Please try again later.",
    })
  })
})
