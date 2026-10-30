import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import App from "./App";
import { FunnelProvider } from "@/context/FunnelContext";
import { I18nProvider } from "@/i18n";
import "./index.css";

// Preview builds (VITE_HASH_ROUTER=1) use hash routes so the funnel works on static hosts.
const Router = import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router>
      <I18nProvider>
        <FunnelProvider>
          <App />
        </FunnelProvider>
      </I18nProvider>
    </Router>
  </React.StrictMode>
);
