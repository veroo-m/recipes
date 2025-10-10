import { useState } from "react";
import Papa from "papaparse";
import { CSVDataContext } from "../util/cvs";

export interface FoodItem {
  category: string;
  item: string;
  servingSize: string;
  calories: number;
  proteins: number;
  fat: number;
  carbs: number;
}

export interface CSVContextType {
  foodItems: FoodItem[];
  isFileImported: boolean;
  parseCSVFile: (file: File) => void;
}

export function CSVProvider({ children }: { children: React.ReactNode }) {
  const [foodItems, setFoodItems] = useState<FoodItem[] | []>([]);

  const isFileImported = foodItems.length > 0;

  const parseCSVFile = (file: File) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      transformHeader: (header) => header.trim().toLowerCase(),
      transform: (value) => value.trim(),
      complete: function (results) {
        const foodItems = results.data as FoodItem[];
        setFoodItems(foodItems);
      },
    });
  };

  const value = {
    foodItems,
    isFileImported,
    parseCSVFile,
  };

  return (
    <CSVDataContext.Provider value={value}>{children}</CSVDataContext.Provider>
  );
}
