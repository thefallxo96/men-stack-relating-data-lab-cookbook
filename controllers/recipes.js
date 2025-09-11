const express = require('express');
const router = express.Router();
const Recipe = require('../models/recipe');
const Ingredient = require('../models/ingredient');

// INDEX: GET /recipes
router.get('/', async (req, res) => {
  try {
    const recipes = await Recipe.find({ owner: req.session.user._id })
      .populate('ingredients')
      .lean();
    res.render('recipes/index.ejs', { recipes });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Could not load recipes.');
    res.redirect('/');
  }
});

// NEW: GET /recipes/new
router.get('/new', async (req, res) => {
  try {
    const ingredients = await Ingredient.find().lean();
    res.render('recipes/new.ejs', { ingredients });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error loading form.');
    res.redirect('/recipes');
  }
});

// CREATE: POST /recipes
router.post('/', async (req, res) => {
  try {
    const recipeData = {
      ...req.body,
      owner: req.session.user._id,
      ingredients: Array.isArray(req.body.ingredients)
        ? req.body.ingredients
        : req.body.ingredients
        ? [req.body.ingredients]
        : []
    };
    const newRecipe = await Recipe.create(recipeData);
    req.flash('success', `${newRecipe.name} created!`);
    res.redirect('/recipes');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Could not create recipe.');
    res.redirect('/recipes/new');
  }
});

// SHOW: GET /recipes/:id
router.get('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id)
      .populate('ingredients')
      .lean();
    if (!recipe) {
      req.flash('error', 'Recipe not found.');
      return res.redirect('/recipes');
    }
    res.render('recipes/show.ejs', { recipe });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Could not load recipe.');
    res.redirect('/recipes');
  }
});

// EDIT: GET /recipes/:id/edit
router.get('/:id/edit', async (req, res) => {
  try {
    const [recipe, ingredients] = await Promise.all([
      Recipe.findById(req.params.id).lean(),
      Ingredient.find().lean()
    ]);

    if (!recipe) {
      req.flash('error', 'Recipe not found.');
      return res.redirect('/recipes');
    }

    res.render('recipes/edit.ejs', { recipe, ingredients });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error loading edit form.');
    res.redirect('/recipes');
  }
});

// UPDATE: PUT /recipes/:id
router.put('/:id', async (req, res) => {
  try {
    const updatedData = {
      ...req.body,
      ingredients: Array.isArray(req.body.ingredients)
        ? req.body.ingredients
        : req.body.ingredients
        ? [req.body.ingredients]
        : []
    };

    const updatedRecipe = await Recipe.findByIdAndUpdate(req.params.id, updatedData, { new: true });
    if (!updatedRecipe) {
      req.flash('error', 'Recipe not found.');
      return res.redirect('/recipes');
    }

    req.flash('success', `${updatedRecipe.name} updated!`);
    res.redirect(`/recipes/${req.params.id}`);
  } catch (err) {
    console.error(err);
    req.flash('error', 'Could not update recipe.');
    res.redirect(`/recipes/${req.params.id}/edit`);
  }
});

// DELETE: DELETE /recipes/:id
router.delete('/:id', async (req, res) => {
  try {
    const deletedRecipe = await Recipe.findByIdAndDelete(req.params.id);
    if (!deletedRecipe) {
      req.flash('error', 'Recipe not found.');
      return res.redirect('/recipes');
    }

    req.flash('success', `${deletedRecipe.name} deleted!`);
    res.redirect('/recipes');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Could not delete recipe.');
    res.redirect('/recipes');
  }
});

module.exports = router;
