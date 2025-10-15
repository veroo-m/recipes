import type { FoodItem } from "../context/CSVContext";

export interface DailyMenu {
  recipe: FoodItem[];
}

const MATCH_TARGET_CALORIES = 750;

const breakFast = {
  calories: 412,
  proteins: 27,
  fat: 5,
  carbs: 72,
};

const oliveOil = {
  calories: 88,
  proteins: 0,
  fat: 10,
  carbs: 0,
};

const availableCalories =
  MATCH_TARGET_CALORIES - breakFast.calories / 2 - oliveOil.calories;

function getRandomInt(min: number, max: number) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
}

export const matchFoodItems = (foodItems: FoodItem[]) => {
  if (foodItems.length === 0) return;

  // don't call it protein. Protein is idiosyncratic for your diet
  const protein = foodItems.filter(
    (item) => item.category.toLowerCase() === "protein"
  )[0]; // Potential undefined error if no protein is found

  const otherFoods = foodItems.filter(
    (item) => item.category.toLowerCase() !== "protein"
  );

  const caloriesFromProtein = protein.calories;

  const gramsNeededProtein = protein.portion;

  const randomFood = otherFoods[getRandomInt(0, otherFoods.length)];

  const remainingCalories = availableCalories - caloriesFromProtein;

  const gramsNeeded = Math.round(
    remainingCalories / (randomFood.calories / 100)
  );

  const portionNeeded = gramsNeeded / 100;

  console.log("protein", protein);
  console.log("randomFood", randomFood);
  console.log("Portion needed: each portion is 100gr ", portionNeeded);

  console.log(
    "total calories",
    protein.calories + (randomFood.calories * gramsNeeded) / 100
  );

  return {
    recipe: [protein, randomFood, gramsNeededProtein, gramsNeeded],
  };
};
