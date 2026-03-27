import mongoose from 'mongoose';

// The schema must match the keys in recipe.json perfectly
const recipeSchema = new mongoose.Schema({
    recipe_name: { type: String, required: true },
    Ingredients: { type: String, required: true },
    total_time: { type: String },
    ingredient_count: { type: String }
});

// Create and export the model
const Recipe = mongoose.model('Recipe', recipeSchema);

export default Recipe;