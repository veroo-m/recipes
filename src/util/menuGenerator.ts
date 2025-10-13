import type { FoodItem } from "../context/CSVContext";

export interface DailyMenu {
  recipe: FoodItem[];
}

const MATCH_TARGET_CALORIES = 1500;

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

  const gramsNeededProtein = protein.portion; // not needed

  const randomFood = otherFoods[getRandomInt(0, otherFoods.length)];

  const remainingCalories = MATCH_TARGET_CALORIES - caloriesFromProtein;

  const gramsNeeded = Math.round(
    remainingCalories / (randomFood.calories / 100)
  );

  console.log(
    "total calories",
    protein.calories + (randomFood.calories / 100) * gramsNeeded
  );

  console.log("protein", protein);
  console.log("randomFood", randomFood);
  console.log("gramsNeeded", gramsNeeded);

  return {
    recipe: [protein, randomFood, gramsNeededProtein, gramsNeeded],
  };
};
