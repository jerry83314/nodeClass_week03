const mongoose = require("mongoose");

const roomsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "name 未填寫"],
  },
  image: {
    type: String,
    default: "",
  },
  createAt: {
    type: Date,
    default: Date.now,
    select: false,
  },
  content: {
    type: String,
    required: [true, "content 未填寫"],
  },
  price: {
    type: Number,
    required: [true, "price 未填寫"],
  },
  post: {
    type: mongoose.Schema.ObjectId,
    ref: 'post',
    required: [true, "post ID 未填寫"],
  }
});

const rooms = mongoose.model("room", roomsSchema);

module.exports = rooms;