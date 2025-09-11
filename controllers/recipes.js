const express = require('express');
const router = express.Router();

const Recipe = require('../models/recipe');
const Ingredient = require('../models/ingredient');

// INDEX: GET /recipes
router.get('/', async (req, res) => {
  try {
    const recipes = await Recipe.find({ owner: req.session.user._id }).populate('ingredients');
    res.render('recipes/index.ejs', { recipes });
  } catch (err) {
    console.log(err);
    res.redirect('/');
  }
});

// NEW: GET /recipes/new
router.get('/new', async (req, res) => {
  const ingredients = await Ingredient.find();
  res.render('recipes/new.ejs', { ingredients });
});

// CREATE: POST /recipes
router.post('/', async (req, res) => {
  try {
    const recipeData = req.body;
    recipeData.owner = req.session.user._id;
    const newRecipe = await Recipe.create(recipeData);
    res.redirect('/recipes');
  } catch (err) {
    console.log(err);
    res.redirect('/recipes');
  }
});

// SHOW: GET /recipes/:id
router.get('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate('ingredients');
    res.render('recipes/show.ejs', { recipe });
  } catch (err) {
    console.log(err);
    res.redirect('/recipes');
  }
});

// EDIT: GET /recipes/:id/edit
router.get('/:id/edit', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    const ingredients = await Ingredient.find();
    res.render('recipes/edit.ejs', { recipe, ingredients });
  } catch (err) {
    console.log(err);
    res.redirect('/recipes');
  }
});

// UPDATE: PUT /recipes/:id
router.put('/:id', async (req, res) => {
  try {
    await Recipe.findByIdAndUpdate(req.params.id, req.body);
    res.redirect(`/recipes/${req.params.id}`);
  } catch (err) {
    console.log(err);
    res.redirect('/recipes');
  }
});

// DELETE: DELETE /recipes/:id
router.delete('/:id', async (req, res) => {
  try {
    await Recipe.findByIdAndDelete(req.params.id);
    res.redirect('/recipes');
  } catch (err) {
    console.log(err);
    res.redirect('/recipes');
  }
});

module.exports = router;
