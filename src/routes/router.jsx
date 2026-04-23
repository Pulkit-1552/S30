import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";
import AppError from "../components/AppError";
import AppLayout from "../layout/AppLayout";
const Login = lazy(()=>import ("../components/Login"));
const Home = lazy(()=>import ("../components/Home"));
const Signup = lazy(()=>import("../components/Signup"));
const About = lazy(()=>import("../components/About"));

export const router = createBrowserRouter([
    {
        path:"/",
        element:<AppLayout/>,
        errorElement:<AppError/>,
        children:[{
            path:"/",
            element:<Home/>,
            errorElement:<AppError/>
        },
            {
        path:"/login",
        element:<Login/>,
        errorElement:<AppError/>
    },
    {
        path:"/signup",
        element:<Signup/>,
        errorElement:<AppError/>
    },
    {
        path:"/about",
        element:<About/>,
        errorElement:<AppError/>
    },
    {
        path:"*",
        element:<AppError/>,
        errorElement:<AppError/>
    }
        ]
    }]);

    
    