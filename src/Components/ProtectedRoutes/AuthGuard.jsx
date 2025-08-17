import { Navigate } from 'react-router-dom'

export default function AuthGuard( {children} ) {


    if( localStorage.getItem("userToken") != null ){

        return children

    }else{
    
        return <Navigate to = {'/login'} ></Navigate>
    
    }
  
}
