import "./App.css";
import { Outlet } from "react-router";

function App() {
  return (
    <div>
      <h1 className="text-green-500 text-4xl">Olá mundo</h1>{" "}
      <Outlet />
    </div>
  );
}


export default App;
