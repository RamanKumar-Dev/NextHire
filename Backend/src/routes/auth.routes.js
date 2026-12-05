const {Router} = require("express")
const authController = require("../controllers/auth.controller")
const { authenticateToken } = require("../middlewares/auth.middleware")

const authRouter = Router()

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */

authRouter.post("/register", authController.registerUserController)

/**
 * @route POST /api/auth/login
 * @desc Login with username and password
 * @access Public
 */

authRouter.post("/login", authController.loginUserController)


/**
 * @route POST /api/auth/logout
 * @desc clear token from user cookie and add it to blacklist
 * @access Public
 */

authRouter.post("/logout", authController.logoutUserController)

/**
 * @route GET /api/auth/getUser
 * @desc Get the logged in user
 * @access Private 
 */

authRouter.get("/getUser", authenticateToken, authController.getUserController)

module.exports = authRouter