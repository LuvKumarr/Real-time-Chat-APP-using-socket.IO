import React, { useEffect } from "react";
import SendInput from "./SendInput";
import Messages from "./Messages";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";

function MessageContainer() {
  const {selectedUser,authUser} = useSelector(store=>store.user);//clean up krna hai auth user ko(logged in user ko)
  const dispatch = useDispatch();
  useEffect(() => { 
    return ()=> dispatch(setSelectedUser(null));////redux me jo phle se auth user pda tha agr is page chhor ke jyga(log out) waiise hi null ho jyga
  },[]);

  return (
    <>
    {
      selectedUser !== null ? (
        <div className="md:min-w-[550px] flex flex-col">
      <div className="flex gap-2 items-center bg-black/40 p-2 rounded-md">
        <div className="avatar online">
          <div className="w-10 p-0 rounded-full">
            <img src={selectedUser?.profilePhoto} alt="user-profile"/>  
          </div>
        </div>
        <div className="flex flex-col flex-1">
          <div className="flex justify-between gap-2">
            <p>{selectedUser?.fullName}</p>
          </div>
        </div>
      </div>
      <Messages/>
      <SendInput/>
    </div>
      ) : (
       <div className="md:min-w-[550px] flex flex-col justify-center items-center h-full text-center bg-gradient-to-b from-gray-800/40 to-gray-900/20 rounded-lg shadow-inner">
  <h1 className="text-3xl font-bold text-white mb-2 animate-fade-in">
    Hi, <span className="text-gray-400">{authUser?.fullName || "Guest"}</span> 👋
  </h1>
  <p className="text-lg text-gray-300">
    Let's <span className="font-semibold text-blue-300">start a conversation</span>!
  </p>
</div>
      )
    }
    </>

    
  );
}

export default MessageContainer;
