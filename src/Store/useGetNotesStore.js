import { create } from "zustand";
import { myaxios } from "../api/myAxios";

export const useGetNotesStore = create( (set) => ({

    orignalNotes : [],

    isLoading : false,    
    
    searchvalue : "",

    setSearchValue : (newValue) => set({ searchvalue : newValue }),

    // state is object conatin all data that stored inthe store 
    // it like be  { notes: [...] , isLoading: false }

    setNotes : (newNotes) => set({
        orignalNotes : newNotes
    }),


    setAddNote : (newNote) => set( (state) => ({

        ...state,
        
        orignalNotes : [...state.orignalNotes , newNote ],

    }) ),

    getUserNotes : ()=> {

        set({
            isLoading : true
        })
        
        myaxios.get( 'notes' )
    
        .then((res) => {
            
            // console.log( res )

            set({
                orignalNotes : res.data.notes,
                isLoading : false,
            })

        } )
        .catch((err) => {

            console.log( err )

            set({
                orignalNotes : [],
                isLoading : false
            })

        } )

    }

        
} ) )