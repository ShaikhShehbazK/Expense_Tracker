import { createRoot } from "react-dom/client";
import "./index.css";
import { Toaster } from "react-hot-toast";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import App from "./App.jsx";
import { store } from "./store";
import { getTheme } from "./utils/localStorage";
import { applyTheme } from "./utils/theme";

applyTheme(getTheme() || "light");

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
      <Toaster
        toastOptions={{
          className: "dark:!bg-gray-800 dark:!text-gray-100 dark:!border dark:!border-gray-700",
        }}
      />
      <App />
    </BrowserRouter>
  </Provider>
);
