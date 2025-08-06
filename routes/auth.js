const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const users = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/users.json")));

router.get("/signin", (req, res) => {
  res.render("signin", { error: null });
});

router.post("/signin", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    req.session.user = username;
    res.redirect("/borrow");
  } else {
    res.render("signin", { error: "Invalid username or password" });
  }
});

router.get("/signout", (req, res) => {
  req.session.destroy(err => {
    if (err) console.log(err);
    res.redirect("/signin");
  });
});

module.exports = router;
