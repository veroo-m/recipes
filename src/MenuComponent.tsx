export function MenuComponent() {
  return (
    <div>
      <div>Menu</div>
      <div className="weekly-targets">
        <div>
          <MacrosComponent title="Lunch Menu" />
        </div>

        <div>
          <MacrosComponent title="Dinner Menu" />
        </div>
      </div>
    </div>
  );
}

type MacrosComponentProps = {
  title: string;
};

const MacrosComponent = ({ title }: MacrosComponentProps) => {
  return (
    <div>
      {title}
      <div>Total Calories</div>
      <div>Protein</div>
      <div>Carbs</div>
      <div>Fats</div>
    </div>
  );
};
