import axios from "axios";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import * as yupp from 'yup'

export default function SignUp() {

    const nav = useNavigate()


    const validationSchema =  yupp.object().shape({

       "name": yupp.string().min(3, "Name must be at least 3 letters").max(40, "Name must be at most 40 letters").required("Name is required"),
   
       "email" : yupp.string().email("Invalid Email").required("Email Is Required"),
   
       "password" : yupp.string().min(6).max(12).required("Password is required") ,

       "age" : yupp.number().min(12).max(99).required("Age is required"),

       "phone" : yupp.string().matches(/^01[125][0-9]{8}$/).required("Phone Number is required")

    });


    const formikk = useFormik({
        
        initialValues : {
            
          "name":"",
          "email":"",
          "password":"",
          "age":"",
          "phone":""
        
        } ,

        validationSchema,

        onSubmit : sendSignUpData
        
    })
    


    function sendSignUpData( values , helpers ){

        axios.post( 'https://note-sigma-black.vercel.app/api/v1/users/signUp' , values )
      
        .then(() => {
          
          // console.log(res)

          toast.success("Account created successfully")

          helpers.resetForm()

          nav('/login')

        } )
        .catch((err) => {

          // console.log(err)

          toast.error(err.response.data.msg)

        } )
        .finally(()=> {

          helpers.setSubmitting(false)
        
        })

    }

    



  return (

    <>
    
     <div className="flex justify-center items-center container mx-auto rounded-2xl shadow-lg overflow-hidden max-w-4xl">
        
        <div className="w-full flex flex-col items-center justify-center px-6">
     
          <form  

          onSubmit = { formikk.handleSubmit }
          
          className="w-full max-w-sm text-center bg-re-500">
            
            {/* Title */}
            <h2 className="text-4xl font-bold text-gray-900">Create Account</h2>
          
            <p className="text-sm text-gray-500 mt-3 mb-8">
              Sign Up To Get Started
            </p>


            {/* Name Field */}
            <div className="w-full mb-2">

            <div className=" flex items-center mb-4 w-full border border-gray-300 rounded-full h-12 pl-2.5 gap-3 focus-within:border-indigo-400">

              <input 
                type="text" 
                placeholder="Name" 
                className="bg-transparent flex-1 text-gray-700 placeholder-gray-400 outline-none text-sm" 
                
                name = 'name'

                value = {formikk.values.name}

                onChange = {formikk.handleChange}

                onBlur = {formikk.handleBlur}
              />

            </div>

            {
              formikk.errors.name && formikk.touched.name ?
            
                 <p className = "font-bold text-red-500 text-sm mb-2">{ formikk.errors.name }</p>

              : 

                ""
            
            }

            </div>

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

            {/* Age Field */}
            <div className="w-full mb-2">
            
            <div className="flex items-center mt-6 w-full border border-gray-300 rounded-full h-12 pl-2.5 gap-3 focus-within:border-indigo-400">

              <input 
                type="number" 
                placeholder="Age" 
                className="bg-transparent flex-1 text-gray-700 placeholder-gray-400 outline-none text-sm" 

                name = 'age'

                value = {formikk.values.age}

                onChange = {formikk.handleChange}

                onBlur = {formikk.handleBlur}

                 
              />
            
            </div>

            {
              formikk.errors.age && formikk.touched.age ?
            
                 <p className = "font-bold text-red-500 text-sm mb-2">{ formikk.errors.age }</p>

              : 

                ""
            
            }

            </div>
 
            {/* Phone Field */}
            <div className="w-full mb-2">
            
            <div className="flex items-center mt-6 w-full border border-gray-300 rounded-full h-12 pl-2.5 gap-3 focus-within:border-indigo-400">

              <input 
                type="tel" 
                placeholder="Phone Number" 
                className="bg-transparent flex-1 text-gray-700 placeholder-gray-400 outline-none text-sm" 

                name = "phone"

                value = {formikk.values.phone}

                onChange = {formikk.handleChange}

                onBlur = {formikk.handleBlur}

              />
            
            </div>

            {
              formikk.errors.phone && formikk.touched.phone ?
            
                 <p className = "font-bold text-red-500 text-sm mb-2">{ formikk.errors.phone }</p>

              : 

                ""
            
            }

            </div>


            {/* Create Account Button */}
            <button 

              disabled = { formikk.values.name === "" || formikk.values.email === "" || formikk.values.password === "" || formikk.values.age === "" || formikk.values.phone === "" }

              type="submit" 
              className=" disabled:bg-indigo-300 disabled:text-white disabled:cursor-not-allowed  cursor-pointer mt-8 w-full h-11 rounded-full text-white bg-indigo-500 hover:bg-indigo-600 transition-colors"
            >

              {
                formikk.isSubmitting === true ? 
                
                <i className = "fa-solid fa-spinner fa-spin"></i> 

                :

               "Create Account"

              }
            
            </button>

            {/* Sign In Link */}
            <p className="text-gray-500 text-sm mt-4 mb-3  text-center">
            
              Have an account?{" "}
            
              <Link to = {'/login'} className="text-indigo-500 hover:underline">Sign In</Link>
            
            </p>

          </form>
        
        </div>
      
      </div>

    </>
  
 )

}
