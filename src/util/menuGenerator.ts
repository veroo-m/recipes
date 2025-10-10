import type { FoodItem } from "../context/CSVContext";

export interface DailyMenu {
  recipes: FoodItem[];
  calories: number;
  proteins: number;
  fat: number;
  carbs: number;
}

const matchRecipes = (recipes: FoodItem[]) => {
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
  }

  const matchingRecipe =
    matchingRecipes[Math.floor(Math.random() * (matchingRecipes.length - 0))];

  return [matchingRecipe, randomRecipe];
};

export function generateDailyMenu(recipes: FoodItem[]): DailyMenu | null {
  if (recipes.length === 0) {
    return null;
  }

  let matchedRecipes: FoodItem[] = [];

  while (matchedRecipes.length === 0) {
    matchedRecipes = matchRecipes(recipes);
  }

  const [lunchMenu, dinnerMenu] = matchedRecipes;

  return {
    recipes: [lunchMenu, dinnerMenu],
    calories: lunchMenu.calories + dinnerMenu.calories,
    proteins: lunchMenu.proteins + dinnerMenu.proteins,
    fat: lunchMenu.fat + dinnerMenu.fat,
    carbs: lunchMenu.carbs + dinnerMenu.carbs,
  };
}
