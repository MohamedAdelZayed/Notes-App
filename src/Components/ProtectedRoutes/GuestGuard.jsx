import { Navigate } from "react-router-dom"

export default function GuestGuard({children}) {
    

    if( localStorage.getItem("userToken") === null ){

        return children

    }else{
    
        return <Navigate to = '/home' />
    
    }

    
}
