const userModel = require("../models/user.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const blacklistTokenModel = require("../models/blacklist.model")

/**
 * @name: registerUserController
 * @desc Register a new user, expects username, email and password in the request body
 * @route POST /api/auth/register
 * @access Public
 */

async function registerUserController(req, res) {
    const { username, email, password } = req.body

    if (!username || !email || !password) {
        return res.status(400).json({ message: "Please provide username, email and password" })
    }

    const isUserExists = await userModel.findOne({ 
        $or: [{username}, {email}]
    })

    if (isUserExists) {
        return res.status(400).json({ message: "User already exists with this username or email" })
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await userModel.create({ username, email, password: hashedPassword })

    const token = jwt.sign(
        { id: newUser._id }, 
        process.env.JWT_SECRET, 
        { expiresIn: '1d' }
    )

    res.cookie("token", token)

    res.status(201).json({ 
        message: "User registered successfully",
        user: {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email
       },
    })
}

/**
 * @name: loginUserController
 * @desc Login a user, expects email and password in the request body
 * @route POST /api/auth/login
 * @access Public
 */

async function loginUserController(req, res) {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })

        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)
        
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid email or password" })
        }

        const token = jwt.sign(
            { id: user._id }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1d' }
        )
        res.cookie("token", token)
        res.status(200).json({
            message: "User logged in successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
        },
        })
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
}

/**
 * @logoutUserController
 * @desc Logout a user, expects token in the request cookies
 * @route POST /api/auth/logout
 * @access Public
 */

async function logoutUserController(req, res) {
    const token = req.cookies.token

    if (token) {
        // Add the token to the blacklist
        await blacklistTokenModel.create({ token })
    }

    // Clear the token from the user's cookie
    res.clearCookie("token")

    res.status(200).json({ message: "User logged out successfully" })
}

/**
 * @name: getUserController
 * @desc Get the logged in user details
 * @route GET /api/auth/getUser
 * @access Private
 */

async function getUserController(req, res) {

    const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message: "User fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getUserController
}