import { useEffect, useState } from "react"
import NoteCard from "../NoteCard/NoteCard"
import Modal from "../Modal/Modal"
import { useGetNotesStore } from "../../Store/useGetNotesStore"
import { useNavigate } from "react-router-dom"

export default function Home() {


    const [showModal, setshowModal] = useState(false)

    const { orignalNotes, getUserNotes , isLoading , searchvalue } = useGetNotesStore()

    const nav = useNavigate()

    const [noteData, setnoteData] = useState({})


    const [ showSaveBtn , setshowSaveBtn ] = useState(false)
    

    function logout(){
      
      localStorage.removeItem("userToken")

      nav('/login')

    }


    const filterNotes = orignalNotes.filter( (note) => {

      return note.title.toLowerCase().includes( searchvalue.toLowerCase() )

      // Note 
      //  If searchValue = "" → .includes("") is always true → all notes pass the filter → you see all notes again

    } ) ;             


    function handleAdd (){

      setshowModal(!showModal) 
    
      setnoteData( {

        title : "",

        content : ""
      
      } )

      setshowSaveBtn(false)

    }


    useEffect( () => {

        getUserNotes()
    
    } , [] )





  return (
    <>
    

    <div className = "w-full min-h-screen flex">

      {/* Sidebar */}
      <div className="bg-[#0c3079] w-16 md:w-60 text-white border-r border-gray-200 shrink-0 transition-all duration-300 px-2 md:px-4">

        <button className="flex items-center gap-3 py-3 px-2 md:px-7 cursor-pointer hover:bg-[#144a9f] transition-colors duration-300">
        
          <i className="fa-solid fa-house"></i>
        
          <p className="hidden md:block">Home</p>
        
        </button>

        <button 
        
        onClick = {()=> logout() }

        className="flex items-center gap-3 py-3 px-2 md:px-7 cursor-pointer hover:bg-[#144a9f] transition-colors duration-300">
         
          <i className="fa-solid fa-arrow-right-from-bracket rotate-180"></i>
        
          <p className="hidden md:block">Logout</p>
        
        </button>

      </div>


      {/* Main Content */}
      <div className="flex-1 p-4 relative ">

        <div className="flex justify-between items-center mb-6 ">

        <div className="bg-[#0c3079] text-white font-bold py-2 px-4 rounded-lg transition-colors hover:bg-[#144a9f]"> 
            
              Notes : <span className="text-white  font-extrabold"> {orignalNotes.length} </span>
         
         </div>
      
          <button

          onClick = { ()=> handleAdd()}
          
          className="bg-[#0c3079] cursor-pointer text-white font-semibold py-2 px-4 rounded-lg transition-colors hover:bg-[#144a9f]">
            
            <i className="fa-solid fa-plus"></i>
            <span className='ml-1.5' >Add Notes</span>
          
          </button>
      
        </div>


        {
          isLoading === true  ?  <div className = "min-h-screen flex justify-center items-center text-4xl"> <i className="fa-solid fa-spinner animate-spin "></i> </div>
                               
            
          : filterNotes.length > 0 ? 

         <div className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2 ">

            {
                filterNotes?.map( (note) => {

                  return(

                        <>
                        
                        <NoteCard key = {note._id} note = {note} showModal = {showModal} setshowModal = {setshowModal}
                        
                        noteData = {noteData} setnoteData = {setnoteData} setshowSaveBtn = {setshowSaveBtn} />

                        </>


                    )
                } )
            }

         </div>

           : 

            <div className = "min-h-screen pt-5 font-bold flex justify-center text-3xl text-gray-600 ">No Notes Available !</div> 


           }



          {

            showModal === true &&  <Modal showModal = {showModal} setshowModal = {setshowModal} noteData = {noteData} setnoteData = {setnoteData}
            
              showSaveBtn = {showSaveBtn} />
          
          }
           

        </div>

    </div>


    </>
  )
}
