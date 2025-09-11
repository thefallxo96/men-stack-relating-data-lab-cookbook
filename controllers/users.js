const express = require('express');
const router = express.Router();
const User = require('../models/user');
const Recipe = require('../models/recipe');

// Community page: list all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find().lean();
    res.render('users/index.ejs', { users });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Could not load users.');
    res.redirect('/');
  }
});

// Profile page: show one user and their recipes
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).lean();
    const recipes = await Recipe.find({ owner: user._id }).populate('ingredients').lean();
    res.render('users/show.ejs', { user, recipes });
  } catch (err) {
    console.error(err);
    req.flash('error', 'User not found.');
    res.redirect('/users');
  }
});

module.exports = router;
