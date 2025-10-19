import {Server} from "socket.io";
import http from "http";
import express from "express";


const app = express();
 
const server = http.createServer(app);
const io = new Server(server,{              //upr wala server aur obj paas krna h
    cors:{
        origin:['http://localhost:5174'],   //frontend jis localhost pe listen ho rha hai whi dalna hai
        methods:["POST","PUT"],
    },
});

export const getReceiverSocketId = (receiverId) => {
    return userSocketMap[receiverId]; //socketId return krega jiska jiska userId receiver id se match krega
}

const userSocketMap = {}; //{userId -> socketId} sara online user ka rhega

io.on('connection',(socket) => {         //socket variable name hai kucch  bbi likh skte ho jo ki call back fn hoga
    console.log("User Connected", socket.id);

    const userId = socket.handshake.query.userId;
    if(userId !== undefined) {
        userSocketMap[userId] = socket.id; //userId is key,socket.id is map
    }
    io.emit('getOnlineUsers',Object.keys(userSocketMap)); //userSocketMap ka sara online user frontend pe chla jyga

    socket.on('disconnect',()=>{
        console.log('user disconnected',socket.id);
        delete userSocketMap[userId];
        io.emit('getOnlineUsers',Object.keys(userSocketMap)); //update krdo map ko delete k baad
    })
})

export {app,io,server}