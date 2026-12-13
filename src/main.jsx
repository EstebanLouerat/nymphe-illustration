import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import "./styles/main.css";
import "./styles/richText.css";
import "./styles/Checkout.css";
import "./styles/Account.css";

// Cloudflare Web Analytics : gratuit, sans cookie. Actif seulement si le token est défini.
const cfBeaconToken = import.meta.env.VITE_CF_BEACON_TOKEN;
if (cfBeaconToken && import.meta.env.PROD) {
  const s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.dataset.cfBeacon = JSON.stringify({ token: cfBeaconToken });
  document.head.appendChild(s);
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
