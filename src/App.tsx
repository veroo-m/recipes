import "./App.css";
import { ImportCSVComponent } from "./ImportCSVComponent";
import { FieldsComponent } from "./FieldsComponent";
import { MenuComponent } from "./MenuComponent";
import { useCSVData } from "./util/cvs";

function App() {
  const { isFileImported, recipes } = useCSVData();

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
            <FieldsComponent name="calories" />
            <FieldsComponent name="protein" />
          </div>
        </div>
      ) : (
        <MenuComponent />
      )}
    </>
  );
}

export default App;
