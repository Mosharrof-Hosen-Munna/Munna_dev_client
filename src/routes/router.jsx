import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout/MainLayout";
import NotFound from "../Pages/NotFound/NotFound";
import Home from "../Pages/Home/Home";
import About from "../Pages/About/About";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <NotFound/>,
    children:[
        {
            index:true,
            Component:Home
        },
        {
          path:'about',
          Component: About
        }
    ]
  },
]);

