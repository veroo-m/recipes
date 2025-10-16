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
          <MacrosComponent title="Protein" menu={lunch.base} />
          <MacrosComponent
            title={`${lunch.nonBase.item} (${Math.round(
              lunch.nonBasePortionNeeded * 100
            )}g)`}
            menu={lunch.nonBase}
          />
        </div>

        <div>
          <h3>Dinner Menu ({dinnerTotalCalories} cal)</h3>
          <MacrosComponent title="Protein" menu={dinner.base} />
          <MacrosComponent
            title={`${dinner.nonBase.item} (${Math.round(
              dinner.nonBasePortionNeeded * 100
            )}g)`}
            menu={dinner.nonBase}
          />
        </div>
      </div>
      <div>Total Daily Calories: {totalDailyCalories}</div>
      <div>Total Proteins: {totalProteins}g</div>
    </div>
  );
}
