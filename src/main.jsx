// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

// Стилі з попередньої роботи: спочатку фреймворк, потім змінні та власні правила
import "./css/bootstrap.min.css";
import "./css/variables.css";
import "./css/style.css";

// Скрипти Bootstrap потрібні для згортання меню на вузьких екранах
import "./js/bootstrap.bundle.min.js";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);
