import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { FunnelProvider } from "@/context/FunnelContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <FunnelProvider>
        <App />
      </FunnelProvider>
    </BrowserRouter>
  </React.StrictMode>
);
