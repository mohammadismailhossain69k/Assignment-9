import { createBrowserRouter } from "react-router";
import MainLayout from "../MainLayout/MainLayout";
import MainHomePage from "../pages/MainHomePage";
import ToyDetailsPage from "../pages/ToyDetailsPage";
import Errorpage from "../pages/Errorpage";
import Resister from "../pages/Resister";
import Login from "../pages/Login";
import AllToy from "../pages/AllToy";
import Contact from '../pages/Contact'
const router = createBrowserRouter([
    {
        path: '/',
        element:<MainLayout/>,
        errorElement:<Errorpage/>,
        hydrateFallbackElement:<p>Loading....</p>,
        children:[
            {
                index: true,
                loader:()=> fetch('/Toys.json'),
                element:<MainHomePage/>,
            },
            {
                path: 'detailsPage/:id',
                loader:()=>fetch('/Toys.json'),
                element:<ToyDetailsPage/>,
            },
            {
                path: '/alltoy',
                loader:()=> fetch('/Toys.json'),
                element:<AllToy/>,
            },
            {
                path: '/signup',
                element:<Resister/>,
            },
            {
                path: '/contact',
                element:<Contact/>,
            },
            {
                path:'/login',
                element:<Login/>,
            },
            
        ]
    }
])

export default router;