
import { toast } from 'react-toastify';
import { useGetNotesStore } from '../../Store/useGetNotesStore';
import { myaxios } from './../../api/myAxios';

export default function NoteCard( { note , setshowModal , setnoteData , setshowSaveBtn } ) {


  const {getUserNotes} = useGetNotesStore()


  function handleEdit( id , title , content ){
    
    setshowModal(true)

    const cardData = {

      "noteId" : id, 

      "title": title,
  
      "content": content
    
    }

    setnoteData( cardData )

    setshowSaveBtn(true)
  
  }


  function deleteNote( noteId ){

    myaxios.delete(`notes/${noteId}`)
    
    .then( () => {
    
      getUserNotes()

      toast.success("Note Deleted Successfully");
    
    } )
    .catch( (err) => {
    
      console.log(err)

       toast.error("Error Happen !");
    
    } )

  }



  return (
    <>
    
     <div className="bg-white relative dark:bg-gray-800 shadow-md rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md
    
     transform hover:scale-[1.02]  transition-all duration-200"
      >
    
        <div className="cursor-pointer w-fit absolute top-3.5 right-2 flex  gap-2 ">
    
          {/* delete Icon */}
          <i
            
            onClick = { () => deleteNote(note._id) }

            className="fa-solid fa-trash text-red-500"
          ></i>

         {/* edit Icon */}
          <i

            onClick = { ()=> handleEdit( note._id , note.title , note.content )  }

            className ="fa-solid fa-pen-to-square text-blue-600"
          ></i>
    
        </div>

        {/* Title */}
        <h2
        
        className="text-2xl py-4 font-extrabold text-[#305aad] dark:text-indigo-400 mb-4 tracking-wide border-b-2 border-gradient-to-r from-purple-500 via-indigo-600 to-blue-500 pb-2">
          {note.title}
        </h2>

        <p
        
        className="text-gray-500 mt-2 leading-relaxed tracking-wide text-base font-medium line-clamp-">
          {note.content}
        </p>

        <span className="text-sm text-gray-400 mt-3 block">
    
          {new Date(note.createdAt).toLocaleString("en-US", {

            day: "numeric",
            month: "long",
            year: "numeric",
            // hour : "numeric",
            // minute: "numeric",
            // second: "numeric"
          
          })}

          
        
        </span>
      
      </div>


    </>
  )
}
