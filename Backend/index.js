import express from "express";
import dotenv from "dotenv"
import mongoose from "mongoose"
import cors from "cors";
const app = express()

import bookRoute from "./route/book.route.js"
import userRoute from "./route/user.route.js"

dotenv.config()
const PORT = process.env.PORT || 3000;
const URI = process.env.MONGODB_URI;

app.use(express.json())
app.use(cors());


const connectDB = async ()=>{
    try {
    await mongoose.connect(URI);
    console.log("mongodb connected");
} catch (error) {
    console.log("Error: ",error)
}
}

connectDB();

// define routes

app.use('/book',bookRoute);
app.use('/user',userRoute);

app.listen(PORT, ()=>{
    console.log(`server is running ${PORT}`);
})