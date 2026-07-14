import Home from "./Pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Basic from './Pages/Basic';
import Framework from "./Pages/Frameworks";
import Tips from "./Pages/Tips";
import {useContext } from "react";
import Data from "./context/Data";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <h1>Not Found</h1>,
  },
  {
    path: "/Basic",
    element: <Basic />,
  },
  {
    path: "/Framework",
    element: <Framework />,
  },
  {
    path: "/Tips",
    element: <Tips/>,
  },
]);
function App() {
    const {theme} = useContext(Data);
console.log(theme)
  return (
<div className={`${theme}`}>
    <RouterProvider router={router} />
</div>
  
  );
}

export default App;