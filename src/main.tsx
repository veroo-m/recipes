import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { CSVProvider } from "./context/CSVContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CSVProvider>
      <App />
    </CSVProvider>
  </StrictMode>
);
