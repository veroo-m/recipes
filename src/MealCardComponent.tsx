import type { Recipe } from "./context/CSVContext";
type MacrosComponentProps = {
  title: string;
  menu: Recipe;
};

export default function MealCardComponent({
  title,
  menu,
}: MacrosComponentProps) {
  return (
    <div>
      {title}
      <div>Recipe: {menu.name}</div>
      <div>Calories: {menu.calories}</div>
      <div>Proteins: {menu.proteins}</div>
      <div>Carbs: {menu.carbs}</div>
      <div>Fat: {menu.fat}</div>
    </div>
  );
}
