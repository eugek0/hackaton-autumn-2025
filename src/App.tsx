import "@/core/styles/global.scss";
import "@/core/styles/normalize.scss";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <>
      <Outlet />
    </>
  );
}

export default App;
