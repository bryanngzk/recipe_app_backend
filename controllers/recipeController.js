// controllers/recipeController.js
import Recipe from '../models/recipeModel.js';

// @desc    Get all recipes
// @route   GET /api/recipes
// @access  Public (for now)
export const getAllRecipes = async (req, res) => {
  try {
    // Find all recipes in the database
    const recipes = await Recipe.find({});
    
    // Send a success status and the data as JSON
    res.status(200).json(recipes);
  } catch (error) {
    // If something goes wrong, send a 500 Server Error
    res.status(500).json({ message: "Error fetching recipes", error: error.message });
  }
};
