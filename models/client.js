const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema({
  Username: String,
  IDBooksBorrowed: [Number]
});

module.exports = mongoose.model("Client", clientSchema);
