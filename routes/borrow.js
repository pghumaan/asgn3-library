const express = require("express");
const router = express.Router();
const Client = require("../models/Client");
const Book = require("../models/Book");

router.get("/", async (req, res) => {
  if (!req.session.user) {
    return res.redirect("/signin");
  }

  try {
    const client = await Client.findOne({ Username: req.session.user });

    if (!client) {
      return res.status(404).send("Client not found");
    }

    const borrowedBooks = await Book.find({ ID: { $in: client.IDBooksBorrowed } });

    res.render("borrow", {
      username: req.session.user,
      borrowedBooks,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

module.exports = router;
