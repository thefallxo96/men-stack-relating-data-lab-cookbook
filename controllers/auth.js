const express = require('express');
const router = express.Router();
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
      email: req.body.email,
      password: hashedPassword,
    });

    req.session.user = user; // log them in immediately
    res.redirect(`/users/${user._id}/foods`); // send them to their pantry
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error creating account.');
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

    if (!user) {
      req.flash('error', 'User not found.');
      return res.redirect('/auth/sign-in');
    }

    const match = await bcrypt.compare(req.body.password, user.password);

    if (!match) {
      req.flash('error', 'Invalid password.');
      return res.redirect('/auth/sign-in');
    }

    req.session.user = user;
    res.redirect(`/users/${user._id}/foods`);
  } catch (err) {
    console.error(err);
    req.flash('error', 'Login failed.');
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
