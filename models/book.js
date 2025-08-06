const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  ID: Number,
  Title: String,
  Author: String,
  Available: Boolean
});

module.exports = mongoose.model("Book", bookSchema);
