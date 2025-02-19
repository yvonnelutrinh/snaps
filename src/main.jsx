import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

export const BASE_URL = "https://unit-3-project-c5faaab51857.herokuapp.com";
export const API_KEY = "0007568b-3b0c-4a51-9a18-ec3eea6ddb83";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
