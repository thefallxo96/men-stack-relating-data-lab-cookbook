const express = require('express');
const User = require('../models/user.js');
const bcrypt = require('bcrypt');

// ================== SIGN UP ==================
router.get('/sign-up', (req, res) => {
  res.render('auth/sign-up.ejs');
});

router.post('/sign-up', async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const user = await User.create({
      username: req.body.username,
      password: hashedPassword,
    });
    req.session.user = user; // log in the user immediately
    res.redirect(`/users/${user._id}/foods`);
  } catch (err) {
    console.error(err);
    res.redirect('/auth/sign-up');
  }
});

// ================== SIGN IN ==================
router.get('/sign-in', (req, res) => {
  res.render('auth/sign-in.ejs');
});

router.post('/sign-in', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username });
    if (!user) return res.redirect('/auth/sign-in');

    const match = await bcrypt.compare(req.body.password, user.password);
    if (!match) return res.redirect('/auth/sign-in');

    req.session.user = user;
    res.redirect(`/users/${user._id}/foods`);
  } catch (err) {
    console.error(err);
    res.redirect('/auth/sign-in');
  }
});

// ================== SIGN OUT ==================
router.get('/sign-out', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

module.exports = router;
const express = require('express');
const router = express.Router();
const User = require('../models/user');
const Recipe = require('../models/recipe');

// Index: list all users
router.get('/', async (req, res) => {
  const users = await User.find();
  res.render('users/index.ejs', { users });
});

// Show: list a single user's recipes
router.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  const recipes = await Recipe.find({ owner: user._id });
  res.render('users/show.ejs', { user, recipes });
});

module.exports = router;
