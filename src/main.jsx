import { createRoot } from "react-dom/client";
import "./index.css";
import { ContextProvider } from "./context/MyContext.jsx";
import MyRoutes from "./routes/MyRoutes.jsx";

createRoot(document.getElementById("root")).render(
  <ContextProvider>
    <MyRoutes />
  </ContextProvider>,
);
