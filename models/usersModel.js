const mongoose = require("mongoose");

const usersSchema = new mongoose.Schema({
  name: {
    type: String,
    default: ""
  },
  email: {
    type: String,
    default: "",
  },
  photo: {
    type: String,
    default: "",
  }
});

const users = mongoose.model("user", usersSchema);

module.exports = users;