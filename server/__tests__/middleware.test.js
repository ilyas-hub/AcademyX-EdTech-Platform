const jwt = require("jsonwebtoken")
const { auth, isStudent, isInstructor, isAdmin } = require("../middleware/auth")
const { ACCOUNT_TYPE } = require("../utils/constants")

process.env.JWT_SECRET = "test-secret"

const mockRequest = (overrides = {}) => ({
  cookies: {},
  body: {},
  header: jest.fn().mockReturnValue(null),
  ...overrides,
})

const mockResponse = () => {
  const res = {}
  res.status = jest.fn().mockReturnValue(res)
  res.json = jest.fn().mockReturnValue(res)
  return res
}

const mockNext = jest.fn()

describe("Auth Middleware", () => {
  beforeEach(() => {
    mockNext.mockClear()
  })

  test("should call next with error if no token provided", async () => {
    const req = mockRequest()
    const res = mockResponse()
    const next = jest.fn()

    await auth(req, res, next)

    expect(next).toHaveBeenCalled()
    const error = next.mock.calls[0][0]
    expect(error.statusCode).toBe(401)
    expect(error.message).toContain("Authentication required")
  })

  test("should authenticate with valid token in cookie", async () => {
    const token = jwt.sign(
      { email: "test@test.com", id: "123", accountType: "Student" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    )

    const req = mockRequest({ cookies: { token } })
    const res = mockResponse()
    const next = jest.fn()

    await auth(req, res, next)

    expect(next).toHaveBeenCalledWith()
    expect(req.user).toBeDefined()
    expect(req.user.email).toBe("test@test.com")
  })

  test("should authenticate with valid Bearer token in header", async () => {
    const token = jwt.sign(
      { email: "test@test.com", id: "123", accountType: "Student" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    )

    const req = mockRequest({
      header: jest.fn((name) => {
        if (name === "Authorization") return `Bearer ${token}`
        return null
      }),
    })
    const res = mockResponse()
    const next = jest.fn()

    await auth(req, res, next)

    expect(next).toHaveBeenCalledWith()
    expect(req.user).toBeDefined()
  })

  test("should reject invalid token", async () => {
    const req = mockRequest({ cookies: { token: "invalid-token" } })
    const res = mockResponse()
    const next = jest.fn()

    await auth(req, res, next)

    expect(next).toHaveBeenCalled()
    const error = next.mock.calls[0][0]
    expect(error.statusCode).toBe(401)
  })

  test("should reject expired token", async () => {
    const token = jwt.sign(
      { email: "test@test.com", id: "123", accountType: "Student" },
      process.env.JWT_SECRET,
      { expiresIn: "0s" }
    )

    const req = mockRequest({ cookies: { token } })
    const res = mockResponse()
    const next = jest.fn()

    // Wait briefly for token to expire
    await new Promise((resolve) => setTimeout(resolve, 1000))
    await auth(req, res, next)

    expect(next).toHaveBeenCalled()
    const error = next.mock.calls[0][0]
    expect(error.statusCode).toBe(401)
    expect(error.message).toContain("expired")
  })
})

describe("Role Middleware", () => {
  test("isStudent allows Student role", async () => {
    const req = { user: { accountType: ACCOUNT_TYPE.STUDENT } }
    const res = mockResponse()
    const next = jest.fn()

    await isStudent(req, res, next)
    expect(next).toHaveBeenCalledWith()
  })

  test("isStudent denies Instructor role", async () => {
    const req = { user: { accountType: ACCOUNT_TYPE.INSTRUCTOR } }
    const res = mockResponse()
    const next = jest.fn()

    await isStudent(req, res, next)
    const error = next.mock.calls[0][0]
    expect(error.statusCode).toBe(403)
  })

  test("isInstructor allows Instructor role", async () => {
    const req = { user: { accountType: ACCOUNT_TYPE.INSTRUCTOR } }
    const res = mockResponse()
    const next = jest.fn()

    await isInstructor(req, res, next)
    expect(next).toHaveBeenCalledWith()
  })

  test("isInstructor denies Student role", async () => {
    const req = { user: { accountType: ACCOUNT_TYPE.STUDENT } }
    const res = mockResponse()
    const next = jest.fn()

    await isInstructor(req, res, next)
    const error = next.mock.calls[0][0]
    expect(error.statusCode).toBe(403)
  })

  test("isAdmin allows Admin role", async () => {
    const req = { user: { accountType: ACCOUNT_TYPE.ADMIN } }
    const res = mockResponse()
    const next = jest.fn()

    await isAdmin(req, res, next)
    expect(next).toHaveBeenCalledWith()
  })

  test("isAdmin denies Student role", async () => {
    const req = { user: { accountType: ACCOUNT_TYPE.STUDENT } }
    const res = mockResponse()
    const next = jest.fn()

    await isAdmin(req, res, next)
    const error = next.mock.calls[0][0]
    expect(error.statusCode).toBe(403)
  })
})
