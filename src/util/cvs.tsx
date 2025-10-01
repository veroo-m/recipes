import { createContext, useContext } from "react";
import type { CSVContextType } from "../context/CSVContext.tsx";

export const CSVDataContext = createContext<CSVContextType | undefined>(
  undefined
);

export function useCSVData() {
  const context = useContext(CSVDataContext);
  if (context === undefined) {
    throw new Error("useCSVData must be used within a CSVProvider");
  }
  return context;
}
