import { Conversation } from "../models/conversationModel.js"; 
import { Message } from "../models/messageModel.js";
import { getReceiverSocketId, io } from "../socket/socket.js";

export const sendMessage = async (req,res)=>{
    try {
        const senderId = req.id; //loggedin  user ki id(middleware se aa rahi hai)
        const recieverId = req.params.id; //jisko bhejna hai uska id hai ye
        const {message} = req.body;// request body se actual message text

        let gotConversation = await Conversation.findOne({
            participants:{$all :[senderId,recieverId]},
        });
        if(!gotConversation){
            gotConversation = await Conversation.create({
                participants:[senderId,recieverId]
            })
        };
        const newMessage = await Message.create({ 
            senderId,
            recieverId,
            message   //messageModel se message aya jo ham Thunder Client pe as json imput dete hai "message" : ""
        }); 
        if(newMessage){     //newMessage kuchh hai(exist)
            gotConversation.messages.push(newMessage._id); 
        };
        //await gotConversation.save();await newMessage.save();
        //instead hame dono o ek sath krnahai isliye
        await Promise.all([gotConversation.save(),newMessage.save()]);
         

        //socket io
        //Sender → server par message save hota hai → server check karta hai receiver online hai ya nahi → agar online hai → Socket.IO se uske socketId ko event emit kar deta hai.
        const receiverSocketId = getReceiverSocketId(receiverId); //ye socket id deta hai jake socket.js dekho
        if(receiverSocketId){ //Ye check karta hai: agar receiver online hai (toh uska socket id available hai), tab hi message bhejna hai.Agar receiver offline hai, toh usko message real-time nahi milega, sirf DB me store hoga.
        io.to(receiverSocketId).emit("newMessage",newMessage);//'newMessage' ek custom event name hai (yhi cheej aap frontend me socket.on('newMessage', ...) se listen krte ho).//newMessage upr wala //Ye actually, real-time event send karta hai receiver ke socket par.
        }    
 


                                             

        return res.status(201).json({
            newMessage
        })
             
    }catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while sending message.",
        });        
    }
}
export const getMessage = async (req,res)=>{
    try {
        const recieverId=req.params.id;
        const senderId=req.id;  
        const conversation= await Conversation.findOne({
            participants: {$all : [senderId,recieverId]}
        }).populate("messages") ; 
        return res.status(200).json(conversation?.messages);    
    } catch (error) {
        console.log(error);
    }   
 }