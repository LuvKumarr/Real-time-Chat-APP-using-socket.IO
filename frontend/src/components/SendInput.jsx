import React, { useState } from "react";
import { IoSendSharp } from "react-icons/io5";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { setMessages } from "../redux/MessageSlice";



const SendInput = () => {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const { selectedUser } = useSelector((store) => store.user);
  const { messages } = useSelector((store) => store.message);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `http://localhost:8080/api/v1/message/send/${selectedUser?._id}`,
        { message }, //backend ko { message } body me chahiye hota hai
        { withCredentials: true } // agar tu cookie se login check kar raha hai
      );
      dispatch(setMessages([...messages,res.data.newMessage])) //jo pehle se msg hai woh toh ayga hi sath me jo naya msg aa rha hai usko bhi store krna hai  
    } catch (error) {
      console.log(error);
    }
    setMessage(""); //msg bhejte msg box khali hona chahiye 
  };
  return (
    <form onSubmit={onSubmitHandler} className=" py-1">
      <div className="w-full relative">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          type="text"
          placeholder="Send a message..."
          className="p-1.5 border-black border-2 hover cursor-text bg-black/10 hover text-lg rounded-md block w-full bg-grey-600 text-white"
        />
        <button
          type="submit"
          className="absolute flex inset-y-0 end-0 items-center"
        >
          <IoSendSharp />
        </button>
      </div>
    </form>
  );
};

export default SendInput;
