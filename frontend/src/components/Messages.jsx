import React from 'react'
import Message from './Message'
import useGetMessages from '../hooks/useGetMessages'
import { useSelector } from 'react-redux'
import useGetRealTimeMessage from '../hooks/useGetRealTimeMessage'

const Messages= () => {
    useGetMessages();
    useGetRealTimeMessage();
    
    const {messages} = useSelector(store=>store.message);
    
    return(
    <div className= 'px-4 flex-1 overflow-auto'>
        {
            messages && messages?.map((message) => { //jisme ek bhi chat nhi tha usme error ka rha tha isliye (messages &&)
                return (
                    <Message key={message._id} message={message} /> //3rd message is passed as a props
                )
            })
        }
    </div>
  )
  
}


export default Messages
