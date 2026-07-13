import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

// Styles
import "./styles/global.css";
import "./styles/layout.css";
import "./styles/dashboard.css";
import "./styles/books.css";
import "./styles/responsive.css";

// Redux
import { Provider } from "react-redux";
import { store } from "./app/store";



ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
        <App />
    </BrowserRouter>
  </Provider>
);