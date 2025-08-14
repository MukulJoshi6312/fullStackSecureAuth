import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import database from "./config/database.js";
import authRouter from "./routes/authRoutes.js"

//config dotenv to use enviorment variable
dotenv.config();

// create express app
const app = express();

const PORT = process.env.PORT || 3000;
// call database function to connect database
database();

// add middelware 
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}))

// routes

app.use("/api/v1",authRouter)



// default or we can say starting route of the app
app.get("/",(req,res)=>{
    res.send(`<h1>Server is running successfully</h1>`);
})

// here server starting listing on port number 300
app.listen(PORT,()=>{
    console.log(`Server is start on port ${PORT}`)
})