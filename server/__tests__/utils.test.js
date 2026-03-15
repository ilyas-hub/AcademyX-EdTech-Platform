const { convertSecondsToDuration } = require("../utils/secToDuration")
const AppError = require("../utils/AppError")

describe("convertSecondsToDuration", () => {
  test("converts seconds to seconds format", () => {
    expect(convertSecondsToDuration(45)).toBe("45s")
  })

  test("converts seconds to minutes and seconds format", () => {
    expect(convertSecondsToDuration(125)).toBe("2m 5s")
  })

  test("converts seconds to hours and minutes format", () => {
    expect(convertSecondsToDuration(3661)).toBe("1h 1m")
  })

  test("handles zero seconds", () => {
    expect(convertSecondsToDuration(0)).toBe("0s")
  })

  test("handles exact hour", () => {
    expect(convertSecondsToDuration(3600)).toBe("1h 0m")
  })

  test("handles exact minute", () => {
    expect(convertSecondsToDuration(60)).toBe("1m 0s")
  })
})

describe("AppError", () => {
  test("creates error with message and status code", () => {
    const error = new AppError("Test error", 400)
    expect(error.message).toBe("Test error")
    expect(error.statusCode).toBe(400)
    expect(error.isOperational).toBe(true)
  })

  test("is an instance of Error", () => {
    const error = new AppError("Test error", 500)
    expect(error).toBeInstanceOf(Error)
  })
})
