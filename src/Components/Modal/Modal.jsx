import { useFormik } from "formik";
import { myaxios } from "../../api/myAxios";
import { toast } from "react-toastify";
import { useGetNotesStore } from "../../Store/useGetNotesStore";

export default function Modal( { showModal , setshowModal , noteData , showSaveBtn } ) {

   const { setAddNote , getUserNotes  } = useGetNotesStore()
    

    function addNote (values , helpers){

        myaxios.post('notes' , values )

        .then( (res) => {
        
            // console.log(res)

            helpers.resetForm();

            setAddNote( res.data.note )

            setshowModal(false)

            toast.success("Note Added Successfully");
        
        })

        .catch( () => {
        
            // console.log(err)

            toast.error("Error Happen !");
        
        } )
        .finally(()=> {

          helpers.setSubmitting(false)
        
        })
    
    }

    
    function editNote( id , values , helpers ){

      myaxios.put(`notes/${id}` , values)
    
      .then( () => {

        setshowModal(false)

        getUserNotes()

        toast.success("Note Updated")
      
      })
      .catch(() => {
      
        toast.error("Error Happen !");

      })
      .finally(() =>{

        helpers.setSubmitting(false)
      
      })

    }


     const formikkk = useFormik({
   
       initialValues: {
 
         title: noteData.title ,
      
         content: noteData.content ,
    
      },

      onSubmit : (values , helpers) => {

        showSaveBtn === true

        ?

          editNote( noteData.noteId , values , helpers)

        :

          addNote(values , helpers )
      
      }

  });


  return (
    <>
    
    <div className="fixed inset-0 flex justify-center items-center z-50">

        <div className="absolute inset-0 bg-black opacity-50"></div>

        <div className="bg-white rounded-lg shadow-lg py-5 px-3 w-96 z-20">
        
          <button
             
            onClick = { ()=> setshowModal(!showModal) }

            className="cursor-pointer w-full flex justify-end"
          >
            
            <i class="fa-solid fa-xmark"></i>

          </button>

          <h2 className="text-2xl font-semibold mb-4">

             Add Note
          
          </h2>

          <form onSubmit = {formikkk.handleSubmit}  >

            <input
              type="text"
              placeholder="Title"
              className="w-full border border-gray-300 rounded px-3 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-800"

              name="title"
              value={formikkk.values.title}
              onChange={formikkk.handleChange}
              onBlur={formikkk.handleBlur}

            />

            <textarea
              placeholder="Note content"
              className="w-full border border-gray-300 rounded px-3 py-2 mb-4 resize-y outline-none focus:ring-2 focus:ring-blue-800"
              rows={5}

              name="content"
              value={formikkk.values.content}
              onChange={formikkk.handleChange}
              onBlur={formikkk.handleBlur}

            />

            <div className="flex justify-end">
             
              <button type = "submit"

              disabled = {formikkk.values.title.length === 0 || formikkk.values.content.length === 0 } 

                className=" disabled:bg-gray-400 disabled:cursor-not-allowed px-4 py-2 rounded bg-[#0951e2] text-white cursor-pointer"
              >

                {
                    formikkk.isSubmitting === true ?
                    
                    <i className = "fa-solid fa-spinner fa-spin"></i>
                    
                    :
                    

                    showSaveBtn === true

                    ?

                    "Save"

                    :

                    "Add"

               }
              
              
              </button>

            </div>
         
          </form>
        
        </div>
      
      </div>
    


    </>
  )
}
