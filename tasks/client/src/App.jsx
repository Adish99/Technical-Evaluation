import {createBrowserRouter, RouterProvider } from "react-router-dom";
import { WebLayout } from "./components/layout/WebLayout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Register";
import { ErrorPage } from "./pages/ErrorPage";


const App=()=>{
const router=createBrowserRouter([
  {
    path:"/",
    element:<WebLayout/>,
    errorElement:<ErrorPage/>,
    children:[
{
    path:"/",
    element:<Home/>
  },
  {
    path:"/about",
    element:<About/>
  },
  {
    path:"/contact",
    element:<Contact/>
  },

  {
    path:"/login",
    element:<Login/>
  },
  {
    path:"/signup",
    element:<Signup/>
  },
    ]
  }
])
  return(
<RouterProvider router={router}>
</RouterProvider>
  )
}
export default App;