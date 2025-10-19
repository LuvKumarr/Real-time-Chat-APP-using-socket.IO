import {configureStore} from "@reduxjs/toolkit";
import userReducer from "./userSlice";//userReducer naam hai(kuchh bhi) ye userSlice me se jo bhi export ho rha hai usko import krega
import messageReducer from "./MessageSlice";
import socketReducer from "./socketSlice";
const store = configureStore({
    reducer:{
        user: userReducer, //user slice ka naam tha
        message: messageReducer,
        socket: socketReducer
    }
});

export default store; 