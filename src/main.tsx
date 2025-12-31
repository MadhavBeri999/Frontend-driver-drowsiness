import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "@splinetool/viewer";

createRoot(document.getElementById("root")!).render(<App />);
