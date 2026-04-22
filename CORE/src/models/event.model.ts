import mongoose, { Schema, model } from "mongoose";

interface iEvnet {
    eventName: string, 
    totalTicket : number , 
    eventDate : Date , 
}

const event_Schema = new mongoose.Schema<iEvnet>({    
    eventName: {
        type: String, 
        required : true , 
    },
    totalTicket: {
        type: Number,
        required: true,
        min : 1 , 
    },
    eventDate: {
        type: Date, 
        required : true ,
    }
    
} ,{timestamps : true  })  

export const event = model<iEvnet>("event", event_Schema ); 