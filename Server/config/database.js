import mongoose from "mongoose";

const database = async ()=>{
    try{
        mongoose.connection.on('connected',()=>{console.log("Database connected successfully")});
        await mongoose.connect(`${process.env.MONGODB_URI}/AuthDB`);
    }catch(error){
        console.log("Error while try to connect with the database");
        process.exit(1);
    }
}

export default database;