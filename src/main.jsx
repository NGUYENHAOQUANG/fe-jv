import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "@styles/main.scss";
import { GoogleOAuthProvider } from "@react-oauth/google";
const clientId =
  "699176411539-0a2qi6te1j4koeh52ks2djutrpm81md9.apps.googleusercontent.com";
createRoot(document.getElementById("root")).render(
  <GoogleOAuthProvider clientId={clientId}>
    <StrictMode>
      <App />
    </StrictMode>
  </GoogleOAuthProvider>
);
