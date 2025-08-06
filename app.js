const express = require("express");
const exphbs = require("express-handlebars");
const mongoose = require("mongoose");
const session = require("express-session");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// Load routes
const authRoutes = require("./routes/auth");
const borrowRoutes = require("./routes/borrow");

// Session setup
app.use(session({
  secret: "library-secret",
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 3 * 60 * 1000 } // 3 minutes
}));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// View Engine
app.engine(".hbs", exphbs.engine({ extname: ".hbs" }));
app.set("view engine", ".hbs");

// MongoDB connection
mongoose.connect("mongodb+srv://princeghumaan123:532436@cluster0.yozr1cg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Routes
app.use("/", authRoutes);     // login, sign in page
app.use("/borrow", borrowRoutes); // borrow/return logic

// Default route
app.get("/", (req, res) => {
  res.redirect("/signin");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
