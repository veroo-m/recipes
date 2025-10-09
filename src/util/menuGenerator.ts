import type { Recipe } from "../context/CSVContext";

export interface DailyMenu {
  recipes: Recipe[];
  calories: number;
  proteins: number;
  fat: number;
  carbs: number;
}

export function generateDailyMenu(recipes: Recipe[]): DailyMenu | null {
  if (recipes.length === 0) {
    return null;
  }

  let matchedRecipes: Recipe[] = [];

  while (matchedRecipes.length === 0) {
    matchedRecipes = matchRecipes(recipes);
  }

  return {
    recipes: [matchedRecipes[0].name, matchedRecipes[1].name],
    totalCalories: matchedRecipes[0].calories + matchedRecipes[1].calories,
    totalProtein: matchedRecipes[0].proteins + matchedRecipes[1].proteins,
    totalFat: matchedRecipes[0].fat + matchedRecipes[1].fat,
    totalCarbs: matchedRecipes[0].carbs + matchedRecipes[1].carbs,
  };
}

const matchRecipes = (recipes: Recipe[]) => {
  const randomRecipe =
    recipes[Math.floor(Math.random() * (recipes.length - 0))];

  const matchingRecipes = recipes.filter((recipe) => {
    return (
      recipe !== randomRecipe &&
      recipe.calories + randomRecipe.calories === 1450 &&
      recipe.proteins + randomRecipe.proteins === 110
    );
  });

  if (matchingRecipes.length === 0) {
    return [];
  } else return [...matchingRecipes, randomRecipe];
};
