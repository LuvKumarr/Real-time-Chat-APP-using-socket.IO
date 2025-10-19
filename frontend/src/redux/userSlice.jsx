import {createSlice} from "@reduxjs/toolkit";


const userSlice = createSlice({
    name:"user",
    initialState:{ //iske ander sab as a array hai
        authUser:null,  //authUser -> value
        otherUsers:null,  //otherUsers kuchh bhi naam yha
        selectedUser:null,
        onlineUsers:null, //suruat se hi empty array rkhe hai kyuki OtherUser component me ispe includes fn use kiye hai//ya fir udhar hi option chianing laga diye
    },
    reducers:{
        setAuthUser:(state,action)=>{        //setAuthUser -> imcrement / decrement
            state.authUser = action.payload;    // state.authUSer  -> state.value
        },  
        setOtherUsers:(state,action)=>{
            state.otherUsers = action.payload;
        },
        setSelectedUser:(state,action)=>{
            state.selectedUser = action.payload;
        },
        setOnlineUsers: (state,action)=>{
            state.onlineUsers=action.payload;
        }
    }
});
export const {setAuthUser, setOtherUsers, setSelectedUser,setOnlineUsers} = userSlice.actions;
export default userSlice.reducer;