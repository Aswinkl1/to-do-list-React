import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// import Ap from "./components/item.jsx";
// import Input from "./components/input.js";
import Sample from "./sample.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Sample />
  </StrictMode>
);
