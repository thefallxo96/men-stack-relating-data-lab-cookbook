const express = require("express");
const router = express.Router({ mergeParams: true });
const User = require("../models/user.js");

// INDEX – list all pantry items
router.get("/", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    res.render("foods/index.ejs", { pantry: user.pantry, user });
  } catch (err) {
    console.error(err);
    res.redirect("/");
  }
});

// NEW – form to add food
router.get("/new", (req, res) => {
  res.render("foods/new.ejs", { userId: req.params.userId });
});

// CREATE – add new food
router.post("/", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    user.pantry.push(req.body); // req.body = { name: "..." }
    await user.save();
    res.redirect(`/users/${user._id}/foods`);
  } catch (err) {
    console.error(err);
    res.redirect("/");
  }
});

// EDIT – form to edit food
router.get("/:itemId/edit", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    const food = user.pantry.id(req.params.itemId);
    res.render("foods/edit.ejs", { food, userId: user._id });
  } catch (err) {
    console.error(err);
    res.redirect("/");
  }
});

// UPDATE – update food
router.put("/:itemId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    const food = user.pantry.id(req.params.itemId);
    food.set(req.body);
    await user.save();
    res.redirect(`/users/${user._id}/foods`);
  } catch (err) {
    console.error(err);
    res.redirect("/");
  }
});

// DELETE – remove food
router.delete("/:itemId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    user.pantry.id(req.params.itemId).deleteOne();
    await user.save();
    res.redirect(`/users/${user._id}/foods`);
  } catch (err) {
    console.error(err);
    res.redirect("/");
  }
});

module.exports = router;
