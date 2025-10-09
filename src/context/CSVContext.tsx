import { useState } from "react";
import Papa from "papaparse";
import { CSVDataContext } from "../util/cvs";

export interface Recipe {
  name: string;
  calories: number;
  proteins: number;
  fat: number;
  carbs: number;
}

export interface CSVContextType {
  recipes: Recipe[];
  isFileImported: boolean;
  parseCSVFile: (file: File) => void;
}

export function CSVProvider({ children }: { children: React.ReactNode }) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  const isFileImported = recipes.length > 0;

  const parseCSVFile = (file: File) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      transformHeader: (header) => header.trim().toLowerCase(),
      transform: (value) => value.trim(),
      complete: function (results) {
        const recipes = results.data as Recipe[];
        setRecipes(recipes);
      },
    });
  };

  const value = {
    recipes,
    isFileImported,
    parseCSVFile,
  };

  return (
    <CSVDataContext.Provider value={value}>{children}</CSVDataContext.Provider>
  );
}
