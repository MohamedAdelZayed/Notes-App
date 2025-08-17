import { Link, NavLink } from 'react-router-dom'
import { useGetNotesStore } from '../../Store/useGetNotesStore'
import { jwtDecode } from 'jwt-decode';


export default function Navbar() {


  const { setSearchValue } = useGetNotesStore()

  const userToken = localStorage.getItem("userToken")

  const userEmail = userToken ? jwtDecode(userToken).email : null

    


  return (
    <>
    
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm px-4 py-3">
  
  <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
  
    <div className = {`flex ${ userToken === null ? 'w-full' : 'w-full sm:w-auto' }  md:px-4 justify-between items-center`}>

  
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <span className="text-2xl font-bold text-gray-800 dark:text-white">NoteKeeper</span>
      </Link>

      {/* Login/Signup Buttons */}
      { userToken === null && (

        <div className="flex gap-2 sm:gap-4">
        
          <NavLink
            to="/login"
            className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition text-sm sm:text-base"
          >
            Login
          </NavLink>
        
          <NavLink
            to="/signup"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition text-sm sm:text-base"
          >
            SignUp
          </NavLink>
        
        </div>
      
      )}

      {/* UserEmail */}
      { userToken != null && (
      
      <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full shadow-sm ml-2 sm:mt-1.5">
      
          <div className="w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-medium">
            {userEmail.charAt(0).toUpperCase()}
          </div>
      
          <span className="text-gray-800 dark:text-gray-200 font-medium text-sm truncate max-w-[140px] sm:max-w-[200px]">
            {userEmail}
          </span>
      
        </div>
      
      ) }
    
    </div>

    {/* Search Bar */}
    { userToken != null &&(
    
    <div className="w-full sm:w-1/3 mt-3 sm:mt-0">
    
        <input
          type="text"
          placeholder="Search Notes By Title..."
          className="w-full px-4 py-2 rounded-full border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 text-sm sm:text-base outline-none focus:ring-2 focus:ring-indigo-400 dark:focus:ring-indigo-600 transition"

          onChange = {(e)=> setSearchValue(e.target.value) }

        />
    
      </div>
    
    )}

    
    
  </div>

</nav>

    </>
  )
}
