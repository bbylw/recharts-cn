import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/space-grotesk/latin-400.css";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-600.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";

import "./styles/base.css";
import "./styles/sections.css";

import App from "./App";

const container = document.getElementById("root");
if (!container) {
  throw new Error("找不到挂载节点 #root");
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
