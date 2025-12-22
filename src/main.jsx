import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import Root from './Root.jsx';
import Home from './Components/Home/Home.jsx';
import Login from './Components/Login/Login.jsx';
import Signup from './Components/Signup/Signup.jsx';
import AuthProvider from './Context/AuthProvider.jsx';
import MyProfile from './Components/MyProfile/MyProfile.jsx';
import PlantDetails from './Components/PlantDetails/PlantDetails.jsx';
import AllPlants from './Components/AllPlants/AllPlants.jsx';
import PrivateRoutes from './Routes/PrivateRoutes.jsx';
import NotFound from './Components/NotFound/NotFound.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: '/login',
        Component: Login
      },
      {
        path: '/signup',
        Component: Signup
      },
      {
        path: '/my-profile',
        element:
        <PrivateRoutes>
          <MyProfile></MyProfile>
        </PrivateRoutes>
      },
      {
        path: '/plant-details/:id',
        element:
        <PrivateRoutes>
          <PlantDetails></PlantDetails>
        </PrivateRoutes>
      },
      {
        path: '/plants',
        Component: AllPlants
      },
      {
        path: '/*',
        Component: NotFound
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
