import type { FoodItem } from "./context/CSVContext";
type MacrosComponentProps = {
  title: string;
  menu: FoodItem;
  portion: string;
};

export default function MealCardComponent({
  title,
  menu,
  portion,
}: MacrosComponentProps) {
  return (
    <div>
      {title}
      <div>Category: {menu.category}</div>
      <div>Amounts: {portion}</div>
      <div>Calories: {menu.calories}</div>
      <div>Proteins: {menu.proteins}</div>
      <div>Carbs: {menu.carbs}</div>
      <div>Fat: {menu.fat}</div>
    </div>
  );
}
