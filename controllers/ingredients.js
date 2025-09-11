const express = require('express');
const router = express.Router();
const Ingredient = require('../models/ingredient');

// INDEX + CREATE FORM on same page
router.get('/', async (req, res) => {
  const ingredients = await Ingredient.find();
  res.render('ingredients/index.ejs', { ingredients });
});

// CREATE: POST /ingredients
router.post('/', async (req, res) => {
  try {
    await Ingredient.create(req.body);
    res.redirect('/ingredients');
  } catch (err) {
    console.log(err);
    res.redirect('/ingredients');
  }
});

module.exports = router;

const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }
});

module.exports = mongoose.model('Ingredient', ingredientSchema);
