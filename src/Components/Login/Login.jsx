import { Link, useNavigate } from "react-router-dom";  

import person from '../../assets/person.png'
import { toast } from "react-toastify";
import axios from "axios";
import { useFormik } from "formik";

import * as yupp from 'yup'


export default function Login() {


  const nav = useNavigate()

  
    const validationSchema =  yupp.object().shape({

       "email" : yupp.string().email("Invalid Email").required("Email Is Required"),
   
       "password" : yupp.string().min(6).max(12).required("Password is required") ,

    });


    const formikk = useFormik({
        
        initialValues : {
            
          "email": "",
        
          "password": "",
        
        } ,

        validationSchema,

        onSubmit : sendLoginData
        
    })

    

    function sendLoginData( values , helpers ){

        axios.post( 'https://note-sigma-black.vercel.app/api/v1/users/signIn' , values )
      
        .then((res) => {
          
          toast.success("Welcome back!")

          localStorage.setItem("userToken" , res.data.token )

          helpers.resetForm()

          nav('/home')

        } )
        .catch((err) => {

          toast.error(err.response.data.msg)

        } )
        .finally(()=> {

          helpers.setSubmitting(false)
        
        })

    }







  return (

    <>

     <div className="flex container mx-auto bg-white rounded-2xl shadow-lg overflow-hidden max-w-4xl">
        
        {/* Left Image Section */}
        <div className="w-1/2 hidden md:flex bg-indigo-100 items-center justify-center">
          <img className="w-full h-full object-cover" src={person} alt="person" />
        </div>
        
        {/* Right Form Section */}
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center py-12 px-6">
     
          <form
          
          onSubmit = {formikk.handleSubmit}

          className="w-full max-w-sm text-center">
            
            {/* Title */}
            <h2 className="text-4xl font-bold text-gray-900">Sign in</h2>
          
            <p className="text-sm text-gray-500 mt-3 mb-8">
              Welcome back! Please sign in to continue
            </p>


            {/* Email Field */}
            <div className="w-full mb-2">
            
            <div className="flex items-center w-full border border-gray-300 rounded-full h-12 pl-2.5 gap-3 focus-within:border-indigo-400">
          
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-transparent flex-1 text-gray-700 placeholder-gray-400 outline-none text-sm" 

                name = 'email'

                value = {formikk.values.email}

                onChange = {formikk.handleChange}

                onBlur = {formikk.handleBlur}

              />
          
            </div>

            {
              formikk.errors.email && formikk.touched.email ?
            
                 <p className = "font-bold text-red-500 text-sm mb-2">{ formikk.errors.email }</p>

              : 

                ""
            
            }

            </div>

            {/* Password Field */}
            <div className="w-full mb-2">
            
            <div className="flex items-center mt-6 w-full border border-gray-300 rounded-full h-12 pl-2.5 gap-3 focus-within:border-indigo-400">

              <input 
                type="password" 
                placeholder="Password" 
                className="bg-transparent flex-1 text-gray-700 placeholder-gray-400 outline-none text-sm" 

                name = 'password'

                value = {formikk.values.password}

                onChange = {formikk.handleChange}

                onBlur = {formikk.handleBlur}

              />
            
            </div>

            {
              formikk.errors.password && formikk.touched.password ?
            
                 <p className = "font-bold text-red-500 text-sm mb-2">{ formikk.errors.password }</p>

              : 

                ""
            
            }

            </div>


            {/* Remember Me + Forgot Password */}
            <div className="flex items-center justify-between mt-6 text-gray-600 px-2.5">
            
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="h-4 w-4 rounded border-gray-300" />
                Remember me
              </label>
            
              <a href="#" className="text-sm text-indigo-500 hover:underline">
                Forgot password?
              </a>
            
            </div>

            {/* Login Button */}
            <button 

              disabled = { formikk.values.email === "" || formikk.values.password === "" }

              type="submit" 
              className=" disabled:bg-indigo-300 disabled:text-white disabled:cursor-not-allowed  cursor-pointer mt-8 w-full h-11 rounded-full text-white bg-indigo-500 hover:bg-indigo-600 transition-colors"
            >
            
             {
                formikk.isSubmitting === true ? 
                
                <i className = "fa-solid fa-spinner fa-spin"></i> 

                :

                "Login"            
                
            }
            
            </button>

            {/* Sign Up Link */}
            <p className="text-gray-500 text-sm mt-4 text-center">
            
              Don’t have an account?{" "}
            
              <Link to = {'/signup'} className="text-indigo-500 hover:underline">Sign up</Link>
            
            </p>

          </form>
        
        </div>
      
      </div>

    </>
  
 )

}
