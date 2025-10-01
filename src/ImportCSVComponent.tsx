import { useRef } from "react";
import { useCSVData } from "./util/cvs";

export function ImportCSVComponent() {
  const { parseCSVFile } = useCSVData();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleOnClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (!file) {
      return;
    }
    parseCSVFile(file);
    event.target.value = "";
  };

  return (
    <div className="drag-and-drop-container">
      <input
        style={{ display: "none" }}
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        accept=".csv"
      />

      <button onClick={handleOnClick}>Select</button>
    </div>
  );
}
