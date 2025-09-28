import { useState } from "react";
import { ModalComponent } from "./ModalComponent";

export function ImportCSVComponent() {
  const [isClicked, setIsClicked] = useState<boolean>(false);

  return !isClicked ? (
    <button onClick={() => setIsClicked(true)}>Import CSV</button>
  ) : (
    <ModalComponent />
  );
}
