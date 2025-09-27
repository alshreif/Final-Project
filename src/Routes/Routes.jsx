import { createBrowserRouter } from "react-router";
import Error from ".././Pages/Error/Error";
import Home from ".././Pages/Home/Home";
import About from ".././Pages/About/About";
import Contact from ".././Pages/Contact/Contact";
import Shop from ".././Pages/Shop/Shop";
import Login from ".././Pages/Login/Login";
import Profile from ".././Pages/Profile/Profile";
import MainLayout from './../MainLayout/MainLayout';
import Cart from "../Components/Cart/Cart";

const Router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/About',
        element: <About />
      },
      {
        path: '/Contact',
        element: <Contact />
      },
      {
        path: '/Shop',
        element: <Shop />
      },
      {
        path: '/Login',
        element: <Login />
      },
      {
        path: '/Profile',
        element: <Profile />
      },
      {
        path: '/Cart',
        element: <Cart />
      }
    ]
  }
])

export default Router; 
// import { Routes } from "react-router-dom"
// export default function Router() {
//   return (
//     <>
//       <Routes>
        
//       </Routes>
//     </>
//   )
// }
