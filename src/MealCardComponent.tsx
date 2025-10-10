import type { FoodItem } from "./context/CSVContext";
type MacrosComponentProps = {
  title: string;
  menu: FoodItem;
};

export default function MealCardComponent({
  title,
  menu,
}: MacrosComponentProps) {
  return (
    <div>
      {title}
      <div>Category: {menu.category}</div>
      <div>Serving Size: {menu.servingSize}</div>
      <div>Food: {menu.item}</div>
      <div>Calories: {menu.calories}</div>
      <div>Proteins: {menu.proteins}</div>
      <div>Carbs: {menu.carbs}</div>
      <div>Fat: {menu.fat}</div>
    </div>
  );
}
