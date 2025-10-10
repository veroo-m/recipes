import "./App.css";
import { ImportCSVComponent } from "./ImportCSVComponent";
import { TextInputComponent } from "./TextInputComponent";
import { DailyMenuViewComponent } from "./DailyMenuViewComponent";
import { useCSVData } from "./util/cvs";
//import { generateDailyMenu } from "./util/menuGenerator";
//import { useMemo } from "react";

function App() {
  const { isFileImported, foodItems } = useCSVData();

  console.log(foodItems);

  //const dailyMenu = useMemo(() => generateDailyMenu(recipes), [recipes]);

  return (
    <>
      <h1>🍽️ Welcome to the Weekly Menu App</h1>
      <p>
        This app helps you manage your weekly menu and track your progress.
        Because we want to have a hot girl summer next year 🔥
      </p>
      <ImportCSVComponent />
      {!isFileImported ? (
        <div>
          <div>Weekly Targets</div>
          <div className="weekly-targets">
            <TextInputComponent name="calories" />
            <TextInputComponent name="protein" />
          </div>
        </div>
      ) : (
        <DailyMenuViewComponent dailyMenu={null} />
      )}
    </>
  );
}

export default App;
