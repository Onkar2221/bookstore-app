const mongoose = require("mongoose");

const databaseConnection = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/bookStore");
    console.log("Database connect successfully...!");
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = databaseConnection;
