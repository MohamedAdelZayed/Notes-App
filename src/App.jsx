
import { createHashRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Login from './Components/Login/Login'
import SignUp from './Components/SignUp/SignUp';
import Layout from './Components/Layout/Layout';
import { ToastContainer } from 'react-toastify';
import Home from './Components/Home/Home';
import AuthGuard from './Components/ProtectedRoutes/AuthGuard';
import GuestGuard from './Components/ProtectedRoutes/GuestGuard';

function App() {

  const routes = createHashRouter([

    { path : "/" , element : <Layout/> , children : [

    { index : true, element : <GuestGuard> <Login/> </GuestGuard> },

    { path : "/login" , element : <GuestGuard> <Login/> </GuestGuard> },

    { path : "/signup" , element : <GuestGuard> <SignUp/> </GuestGuard> },

    { path : "/home" , element : <AuthGuard> <Home/> </AuthGuard> }


    ] }


  ])

  return (
    <>

      <ToastContainer position = 'top-center' pauseOnHover = {false} autoClose = {2000}  /> 
      
      <RouterProvider router = {routes} ></RouterProvider>
    


    
    </>
  )
}

export default App
