import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";

// Locate the root element in the DOM
const rootElement = document.getElementById("root");

// Ensure the root container exists before initializing the app
if (!rootElement) {
  throw new Error("Failed to find the root element. Ensure index.html contains <div id='root'></div>.");
}

// Create and render the React application root
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);