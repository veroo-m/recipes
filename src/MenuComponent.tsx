import type { Recipe } from "./context/CSVContext";
import type { DailyMenu } from "./util/menuGenerator";

type Props = {
  dailyMenu: DailyMenu | null;
};

export function MenuComponent({ dailyMenu }: Props) {
  if (!dailyMenu) {
    return <div>No daily menu</div>;
  }

  const [lunchMenu, dinnerMenu] = dailyMenu.recipes;

  return (
    <div>
      <div>Menu</div>
      <div className="weekly-targets">
        <div>
          <MacrosComponent title="Lunch Menu" menu={lunchMenu} />
        </div>

        <div>
          <MacrosComponent title="Dinner Menu" menu={dinnerMenu} />
        </div>
      </div>
    </div>
  );
}

type MacrosComponentProps = {
  title: string;
  menu: Recipe;
};

const MacrosComponent = ({ title, menu }: MacrosComponentProps) => {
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
};
