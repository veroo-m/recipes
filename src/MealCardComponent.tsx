import type { FoodItem } from "./context/CSVContext";
type MacrosComponentProps = {
  title: string;
  menu: FoodItem;
  portion: string;
  isBase?: boolean;
};

export default function MealCardComponent({
  title,
  menu,
  portion,
  isBase = true,
}: MacrosComponentProps) {
  return (
    <div>
      {title}
      <div>Category: {menu.category}</div>
      <div>Amounts: {portion}</div>
      {isBase ? (
        <div>Calories: {menu.calories}</div>
      ) : (
        <div>Calories per 100g: {menu.calories}</div>
      )}
      <div>Proteins: {menu.proteins}</div>
      <div>Carbs: {menu.carbs}</div>
      <div>Fat: {menu.fat}</div>
    </div>
  );
}
