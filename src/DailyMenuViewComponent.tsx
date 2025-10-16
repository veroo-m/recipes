import { getTotalProteins, type DailyMenu } from "./util/menuGenerator";
import MacrosComponent from "./MealCardComponent";

type Props = {
  dailyMenu?: DailyMenu;
};

export function DailyMenuViewComponent({ dailyMenu }: Props) {
  if (!dailyMenu) {
    return <div>No daily menu</div>;
  }

  const { lunch, dinner } = dailyMenu;

  const lunchTotalCalories = lunch.base.calories + lunch.nonBaseTotalCalories;
  const dinnerTotalCalories =
    dinner.base.calories + dinner.nonBaseTotalCalories;

  const totalDailyCalories = lunchTotalCalories + dinnerTotalCalories;

  const totalProteins = Math.round(getTotalProteins(dailyMenu));

  return (
    <div>
      <div className="weekly-targets">
        <div>
          <h3>Lunch Menu ({lunchTotalCalories} cal)</h3>
          <MacrosComponent
            title={lunch.base.item}
            menu={lunch.base}
            portion={lunch.base.portion}
          />
          <MacrosComponent
            title={lunch.nonBase.item}
            menu={lunch.nonBase}
            portion={`${lunch.nonBasePortionNeeded}g`}
            isBase={false}
          />
        </div>

        <div>
          <h3>Dinner Menu ({dinnerTotalCalories} cal)</h3>
          <MacrosComponent
            title={dinner.base.item}
            menu={dinner.base}
            portion={dinner.base.portion}
          />
          <MacrosComponent
            title={dinner.nonBase.item}
            menu={dinner.nonBase}
            portion={`${dinner.nonBasePortionNeeded}g`}
            isBase={false}
          />
        </div>
      </div>
      <div>Total Daily Calories: {totalDailyCalories}</div>
      <div>Total Proteins: {totalProteins}g</div>
    </div>
  );
}
