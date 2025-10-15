import type { FoodItem } from "../context/CSVContext";

export interface Meal {
  base: FoodItem;
  nonBase: FoodItem;
  portionNeeded: number;
  vegetableTotalCalories: number;
}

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

export const createMeal = (foodItems: FoodItem[]) => {
  if (foodItems.length === 0) return;

  const base = foodItems.filter(
    (item) => item.category.toLowerCase() === "protein"
  )[0];

  if (!base) return;

  const otherFoods = foodItems.filter(
    (item) => item.category.toLowerCase() !== "protein"
  );

  const caloriesFromProtein = base.calories;

  const randomFood = otherFoods[getRandomInt(0, otherFoods.length)];

  const remainingCalories = availableCalories - caloriesFromProtein;

  const gramsNeeded = Math.round(
    remainingCalories / (randomFood.calories / 100)
  );

  const portionNeeded = gramsNeeded / 100;
  const nonBaseTotalCalories = Math.round(
    (randomFood.calories * gramsNeeded) / 100
  );

  return {
    base: base,
    nonBase: randomFood,
    portionNeeded: portionNeeded,
    vegetableTotalCalories: nonBaseTotalCalories,
  };
};
