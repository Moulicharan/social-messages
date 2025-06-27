import { log } from "console";
import mongoose from "mongoose";
import { de } from "zod/v4/locales";


type ConnectionObject = {
    isConnected ?: number 
}

const connection : ConnectionObject = {}

async function dbConnect() : Promise<void> {
    if(connection.isConnected){
        console.log("already connected to the database")
        return
    }

    try{
        const db = await mongoose.connect(process.env.MONGODB_URI || "", )
        
        connection.isConnected = db.connections[0].readyState
        
        console.log("DB connected successfully");
    }catch(error){
        console.log("database connection failed", error)
        process.exit(1)
    }

}

export default dbConnect;

