import { useEffect } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { setMessages } from "../redux/MessageSlice";


const useGetRealTimeMessage = () =>{
    const { socket } = useSelector(store=>store.socket);
    const { messages } = useSelector(store=>store.message);
    const dispatch = useDispatch();


    useEffect(()=>{

         if (!socket) return; // agar socket null hai toh kuch mat karo
         
        socket?.on('newMessage',(newMessage)=>{ //'newMessage backend se aa rha hai
            dispatch(setMessages([...messages,newMessage]));
        });
        return ()=> socket?.off("newMessage");
    },[setMessages,messages]);
};
export default useGetRealTimeMessage;