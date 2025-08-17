import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../Navbar/Navbar'

export default function Layout() {

   const url = useLocation()

  //  console.log(url.pathname)

  return (
    <>
    
    <Navbar/>

    <div className = {`flex ${ url.pathname === '/home' ? "" : 'justify-center px-6 md:px-16 lg:px-24 xl:px-32 pt-10 pb-10' }  overflow-hidden bg-gray-50`}>
      
      <Outlet/>
    
    </div>
      

    </>

  )
}
