import { redisClient } from "../db/redis.connect";
import  { NextFunction } from "express";
import { event } from "../models/event.model";
export const syncRedisWithDb = async () => {
    const result = await event.find();     
    for (let i = 0; i < result.length; i++){        
        await redisClient.set(`event:${String(result[i]._id)}:inventory`, result[i].totalTicket)
        console.log (`event:${ String(result[i]._id )  }:inventory`, result[i].totalTicket )
    }
}

