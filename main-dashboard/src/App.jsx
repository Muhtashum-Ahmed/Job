import { BrowserRouter } from "react-router-dom";
import "./App.css";
import AppRoutes from "./appRoutes/appRoutes";

function App() {
  return (
    <>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </>
  );
}

export default App;
