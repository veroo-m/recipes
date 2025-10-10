import type { DailyMenu } from "./util/menuGenerator";
import MacrosComponent from "./MealCardComponent";

type Props = {
  dailyMenu: DailyMenu | null;
};

export function DailyMenuViewComponent({ dailyMenu }: Props) {
  if (!dailyMenu) {
    return <div>No daily menu</div>;
  }

  const [lunchMenu, dinnerMenu] = dailyMenu.recipes;

  return (
    <div>
      <div className="weekly-targets">
        <div>
          <MacrosComponent title="Lunch Menu" menu={lunchMenu} />
        </div>

        <div>
          <MacrosComponent title="Dinner Menu" menu={dinnerMenu} />
        </div>
      </div>
      <div>Total Calories: {dailyMenu.calories}</div>
      <div>Total Proteins: {dailyMenu.proteins}</div>
      <div>Total Carbs: {dailyMenu.carbs}</div>
      <div>Total Fat: {dailyMenu.fat}</div>
    </div>
  );
}
