import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import UserProvider from "./component/context/context.jsx";
import ProductPorvider from "./component/context/productContext.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProductPorvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ProductPorvider>
  </StrictMode>
);
