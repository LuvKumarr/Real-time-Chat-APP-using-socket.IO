import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/database.js";
import userRoute from "./routes/userRoute.js";
import cookieParser from "cookie-parser";
import messageRoute from "./routes/messageRoute.js";
import cors from "cors";
import { app,server } from "./socket/socket.js";
dotenv.config({});

const PORT = process.env.PORT || 5000;

//middlewares
app.use(express.urlencoded({ extended: true })); //form ko read krne ke liye

//middleware client json format me req send kr rha hai aur express ko bs js object 
//read krne aata hai , isliye ye MW parses json to js object
app.use(express.json());

app.use(cookieParser());

const corsOption ={
    origin: "http://localhost:5174",
    credentials:true 
}

app.use(cors(corsOption));

// routes 
app.use("/api/v1/user",userRoute);
//upar wale ka line ka mtlb http://localhost:8080/api/v1/user/register
//userRoute se /register aya
app.use("/api/v1/message",messageRoute);

server.listen(PORT , () => {
    connectDB();
    console.log(`server listen at ${PORT}`);
});