import { BrowserRouter, Router, RouterProvider,  } from "react-router";
import {MyRoutes as Routes, routes} from "./App.routes";


function App() {
  return (
    <div className="app-rento">
      <Routes />
      {/* <RouterProvider router={routes} /> */}
    </div>
  );
}

export default App;
