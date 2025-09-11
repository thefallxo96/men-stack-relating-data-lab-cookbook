require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const methodOverride = require("method-override");
const morgan = require("morgan");

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(morgan("dev"));
app.set("view engine", "ejs");

// Session
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
  })
);

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error(err));

// Middleware (custom)
const isSignedIn = require("./middleware/is-signed-in.js");
const passUserToView = require("./middleware/pass-user-to-view.js");
app.use(passUserToView);

// Controllers
const authController = require("./controllers/auth.js");
const foodsController = require("./controllers/foods.js");
const recipesController = require("./controllers/recipes.js"); // ✅ add this

app.use("/auth", authController);
app.use(isSignedIn); // protect routes below
app.use("/users/:userId/foods", foodsController);
app.use("/recipes", recipesController); // ✅ mount recipes controller

// Root route
app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.listen(port, () =>
  console.log(`🚀 Server running on http://localhost:${port}`)
);
