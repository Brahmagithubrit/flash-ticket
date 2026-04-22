import mongoose, { Schema, model } from "mongoose";

interface iuser {
    username: string, 
    password : string  
}

const user_schema = new mongoose.Schema<iuser>({    
    username: {
        type: String, 
        unique: true,        
    },
    password: {
        type: String,
    },
    
} ,{timestamps : true  })  

export const user = model<iuser>("user", user_schema); 