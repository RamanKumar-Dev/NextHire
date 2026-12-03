const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username : {
        type: String,
        unique: [true, "username allready taken"],
        required: true
    },

    email : {
        type: String,
        unique: [true, "Account allready exists with this email"],
        required: true
    },

    password : {
        type: String,
        required: true
    }
})

const UserModel = mongoose.model("Users", userSchema)

module.exports = UserModel