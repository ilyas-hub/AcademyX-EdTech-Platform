const {
  validateEmail,
  validatePassword,
  validateSignup,
  validateLogin,
  validateContactForm,
} = require("../middleware/validate")

const mockRequest = (body = {}) => ({ body })
const mockResponse = () => {
  const res = {}
  res.status = jest.fn().mockReturnValue(res)
  res.json = jest.fn().mockReturnValue(res)
  return res
}

describe("validateEmail", () => {
  test("accepts valid emails", () => {
    expect(validateEmail("test@example.com")).toBe(true)
    expect(validateEmail("user.name@domain.co")).toBe(true)
  })

  test("rejects invalid emails", () => {
    expect(validateEmail("invalid")).toBe(false)
    expect(validateEmail("@domain.com")).toBe(false)
    expect(validateEmail("user@")).toBe(false)
    expect(validateEmail("")).toBe(false)
  })
})

describe("validatePassword", () => {
  test("accepts valid passwords", () => {
    expect(validatePassword("password123")).toBe(true)
    expect(validatePassword("12345678")).toBe(true)
  })

  test("rejects short passwords", () => {
    expect(validatePassword("short")).toBe(false)
    expect(validatePassword("1234567")).toBe(false)
  })

  test("rejects empty/null passwords", () => {
    expect(validatePassword("")).toBe(false)
    expect(validatePassword(null)).toBe(false)
    expect(validatePassword(undefined)).toBe(false)
  })
})

describe("validateSignup", () => {
  test("passes with valid signup data", () => {
    const req = mockRequest({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      password: "password123",
      confirmPassword: "password123",
      otp: "123456",
    })
    const res = mockResponse()
    const next = jest.fn()

    validateSignup(req, res, next)
    expect(next).toHaveBeenCalledWith()
  })

  test("fails with missing fields", () => {
    const req = mockRequest({
      firstName: "John",
      email: "john@example.com",
    })
    const res = mockResponse()
    const next = jest.fn()

    validateSignup(req, res, next)
    expect(next).toHaveBeenCalled()
    const error = next.mock.calls[0][0]
    expect(error.statusCode).toBe(400)
  })

  test("fails with invalid email", () => {
    const req = mockRequest({
      firstName: "John",
      lastName: "Doe",
      email: "invalid-email",
      password: "password123",
      confirmPassword: "password123",
      otp: "123456",
    })
    const res = mockResponse()
    const next = jest.fn()

    validateSignup(req, res, next)
    const error = next.mock.calls[0][0]
    expect(error.message).toContain("valid email")
  })

  test("fails with mismatched passwords", () => {
    const req = mockRequest({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      password: "password123",
      confirmPassword: "different",
      otp: "123456",
    })
    const res = mockResponse()
    const next = jest.fn()

    validateSignup(req, res, next)
    const error = next.mock.calls[0][0]
    expect(error.message).toContain("do not match")
  })
})

describe("validateLogin", () => {
  test("passes with valid login data", () => {
    const req = mockRequest({
      email: "john@example.com",
      password: "password123",
    })
    const res = mockResponse()
    const next = jest.fn()

    validateLogin(req, res, next)
    expect(next).toHaveBeenCalledWith()
  })

  test("fails with missing email", () => {
    const req = mockRequest({ password: "password123" })
    const res = mockResponse()
    const next = jest.fn()

    validateLogin(req, res, next)
    const error = next.mock.calls[0][0]
    expect(error.statusCode).toBe(400)
  })
})

describe("validateContactForm", () => {
  test("passes with valid data", () => {
    const req = mockRequest({
      email: "john@example.com",
      firstname: "John",
      message: "Hello",
    })
    const res = mockResponse()
    const next = jest.fn()

    validateContactForm(req, res, next)
    expect(next).toHaveBeenCalledWith()
  })

  test("fails with invalid email", () => {
    const req = mockRequest({
      email: "invalid",
      firstname: "John",
      message: "Hello",
    })
    const res = mockResponse()
    const next = jest.fn()

    validateContactForm(req, res, next)
    const error = next.mock.calls[0][0]
    expect(error.message).toContain("valid email")
  })
})
