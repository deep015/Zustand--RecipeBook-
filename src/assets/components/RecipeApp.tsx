import { useState } from "react";
import useStore from "../../store";

interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string;
}

const RecipeApp = () => {
  const { recipes, addRecipe, removeRecipe } = useStore();
  const [name, setName] = useState<string>("");
  const [ingredients, setIngredients] = useState<string>("");
  const [instructions, setInstructions] = useState<string>("");
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);

  const handleAddRecipe = () => {
    if (name.trim() === "" || ingredients.trim() === "" || instructions.trim() === "") {
      return;
    }

    addRecipe({
      id: Date.now(),
      name,
      ingredients: ingredients.split(",").map((ingredient) => ingredient.trim()),
      instructions,
    });
    setName("");
    setIngredients("");
    setInstructions("");
  };

  const handleEditRecipe = (recipe: Recipe) => {
    setEditingRecipe(recipe);
    setName(recipe.name);
    setIngredients(recipe.ingredients.join(","));
    setInstructions(recipe.instructions);
  };

  const handleUpdateRecipe = () => {
    if (!editingRecipe) return;
    removeRecipe(editingRecipe.id); // remove old
    addRecipe({
      id: editingRecipe.id,
      name,
      ingredients: ingredients.split(",").map((ingredient) => ingredient.trim()),
      instructions,
    });
    setEditingRecipe(null);
    setName("");
    setIngredients("");
    setInstructions("");
  };

  const handleCancelEdit = () => {
    setEditingRecipe(null);
    setName("");
    setIngredients("");
    setInstructions("");
  };

  return (
    <div className="min-h-screen bg-green-100 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Form Section */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold mb-6 text-center">Recipe Book</h1>
          <div className="space-y-4 mb-6">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Recipe Name"
              className="border border-gray-300 rounded-md py-2 px-4 w-full focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="text"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="Ingredients (comma separated)"
              className="border border-gray-300 rounded-md py-2 px-4 w-full focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="text"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Instructions"
              className="border border-gray-300 rounded-md py-2 px-4 w-full focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div className="flex justify-center space-x-4">
            {editingRecipe ? (
              <>
                <button
                  onClick={handleUpdateRecipe}
                  className="bg-yellow-500 text-white hover:bg-yellow-600 py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  Update Recipe
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="bg-red-500 text-white hover:bg-red-600 py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={handleAddRecipe}
                className="bg-green-500 text-white hover:bg-green-600 py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                Add Recipe
              </button>
            )}
          </div>
        </div>

        {/* Recipes Section */}
        <ul className="space-y-6">
          {recipes.map((recipe) => (
            <li
              key={recipe.id}
              className="bg-white p-6 rounded-lg shadow-md border border-gray-200"
            >
              <h2 className="text-2xl font-semibold mb-2">{recipe.name}</h2>
              <p className="text-gray-700 mb-2">
                <span className="font-medium">Ingredients:</span>{" "}
                {recipe.ingredients.join(", ")}
              </p>
              <p className="text-gray-700 mb-4">
                <span className="font-medium">Instructions:</span>{" "}
                {recipe.instructions}
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={() => handleEditRecipe(recipe)}
                  className="bg-yellow-500 text-white hover:bg-yellow-600 py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  Edit
                </button>
                <button
                  onClick={() => removeRecipe(recipe.id)}
                  className="bg-red-500 text-white hover:bg-red-600 py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RecipeApp;
