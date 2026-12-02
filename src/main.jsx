import { BrowserRouter } from "react-router";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
createRoot(document.querySelector("#root")).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
);