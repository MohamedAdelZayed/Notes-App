import axios from "axios";


export const myaxios = axios.create({

    baseURL : "https://note-sigma-black.vercel.app/api/v1/"

});


// عامل زى الكمين بين الفرونت والباك والعكس
myaxios.interceptors.request.use( (req) => {

    req.headers.token = `3b8ny__${localStorage.getItem("userToken")}`

    return req

}  )


// ملحوظه هامه
// 3b8ny__   in TokenUrl called Secret Key