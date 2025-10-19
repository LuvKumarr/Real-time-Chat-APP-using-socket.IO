import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedUser } from '../redux/userSlice';

const OtherUser=({user})=> {
    const dispatch = useDispatch();
    const {selectedUser,onlineUsers} = useSelector(store =>store.user);
    const isOnline = onlineUsers?.includes(user._id); //onlineUsers array hota hai
    const selectedUserHandler = (user) => {
         dispatch(setSelectedUser(user));
    }

  return (
    <>
    <div onClick={()=>selectedUserHandler(user)} className={`${selectedUser?._id === user?._id ? 'bg-black/30' : ''} flex gap-2 items-center hover:bg-black/30 rounded-md p-2 cursor-pointer transition-all duration-200`}>
        <div className={`avatar ${isOnline ? 'online' : ''}`}>
          <div className="w-10 rounded-full">
            <img src={user?.profilePhoto} alt="user-profile" />
          </div>
        </div>
        <div className="flex flex-col flex-1">
          <div className="flex justify-between gap-2">
           <p>{user?.fullName}</p>
          </div>
        </div>
      </div>
      <div className='divider my-0 py-0 h-1'></div>
    </>
  )
}

export default OtherUser
