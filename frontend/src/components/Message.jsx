import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux';

function Message({message}) {
    const scroll = useRef();
    const {authUser,selectedUser} = useSelector(store=>store.user);//authUser means logged in user 
    console.log("authUser:", authUser);
    useEffect(() => {
        scroll.current?.scrollIntoView({behavior: "smooth"});
     },[message]) //jab jab dependeny(message) change hoga useEffect call krna hai

console.log(authUser);

  return (//agr logged in user aur jo msg send kr rha hai uska id different hai toh chat opposite side se show krna hai
    <div ref={scroll} className= {`chat ${message?.senderId === authUser?._id ? 'chat-end' : 'chat-start'}`}>
  <div className="chat-image avatar">
    <div className="w-10 rounded-full">
      <img
        alt="Tailwind CSS chat bubble component"
        src={ message?.senderId === authUser?._id ? authUser?.profilePhoto : selectedUser?.profilePhoto }
      />
    </div>
  </div>
  <div className="chat-header">
    
    <time className="text-xs opacity-50"> {new Date(message?.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
    </time>
  </div>
  <div className={`chat-bubble ${message?.senderId !== authUser?._id ? 'bg-gray-200 text-black' : 'chat-start'}`}>{message?.message}</div>
</div>
  ) 
}
export default Message
