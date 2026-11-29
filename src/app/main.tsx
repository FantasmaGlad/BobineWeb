import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "../styles/tokens.css";
import "../styles/reset.css";
import { App } from "./App";

const container = document.getElementById("root");
if (container) {
  const tree = (
    <StrictMode>
      <App />
    </StrictMode>
  );
  if (container.hasChildNodes()) {
    hydrateRoot(container, tree);
  } else {
    createRoot(container).render(tree);
  }
}
