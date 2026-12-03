const mongoose = require("mongoose");

const dbUrl = process.env.MONGO_URL;

async function connectToDB() {
  try {
    await mongoose.connect(dbUrl);
    console.log("Connected to Database");
  }
  catch (err) {
    console.log(err);
  }
}

module.exports = connectToDB;
