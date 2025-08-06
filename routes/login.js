const express = require("express");
const router = express.Router();
const Client = require("./models/client");

// GET /signin → show login page
router.get("/signin", (req, res) => {
  res.render("signin", { error: null });
});

// POST /signin → authenticate with MongoDB
router.post("/signin", async (req, res) => {
  const { username } = req.body;

  try {
    const client = await Client.findOne({ Username: username });

    if (!client) {
      return res.render("signin", { error: "Invalid username" });
    }

    req.session.user = client.Username;
    req.session.lastActivity = Date.now();

    res.redirect("/borrow");

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).send("Internal Server Error");
  }
});

// GET /signout → logout
router.get("/signout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/signin");
  });
});

module.exports = router;
