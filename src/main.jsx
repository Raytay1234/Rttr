// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Create root container
const container = document.getElementById("root");
const root = createRoot(container);

// Render the app inside StrictMode
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
