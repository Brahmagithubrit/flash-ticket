import { Request, Response } from "express";
import {event} from "../models/event.model"
import { redisClient } from "../db/redis.connect";




export const handleCreateEvent = async (req: Request, res: Response) => {
  try {
    const { eventName  , totalTicket , eventDate   } = req.body;

    if (!eventName || !totalTicket || !eventDate ) {
      return res.status(400).json({ message: "name or totalTicket or date required" });
      }
      
      if (totalTicket < 0 ) return res.status (400).json ({message : "ticket should be greater than zero"})

    const newEvent  = await event.create({
        eventName , 
        totalTicket,
        eventDate
    });

    

    return res.status(201).json({
      message: "event  created",
      evnet_id : newEvent._id.toString(),      
    });

  } catch {
    return res.status(500).json({ message: "server error" });
  }
};





export const getAllEvents  = async (req: Request, res: Response) => {
  try {
    const events   = await event.find();
    return res.status(200).json({
      message: "event found",
      events  : events ,      
    });

  } catch {
    return res.status(500).json({ message: "server error" });
  }
};


export const reserveEvent = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const key = `event:${id}:inventory`;

    const exists = await redisClient.exists(key);
    if (!exists) {
      return res.status(400).json({ message: "event not initialized" });
    }

    const userId = (req as any).user.userId;
    const reservationKey = `ticket:reserved:${userId}:${id}`;

    const alreadyReserved = await redisClient.exists(reservationKey);
    if (alreadyReserved) {
      return res.status(400).json({ message: "already reserved" });
    }


    const currTicket = await redisClient.decr(key);

    if (currTicket < 0) {
      await redisClient.incr(key);
      return res.status(400).json({ message: "ticket sold out" });
    }

    
    await redisClient.set(reservationKey, "1", {
      EX: 10,
    });

    return res.status(200).json({
      message: "ticket reserved",
      remaining: currTicket,
    });

  } catch {
    return res.status(500).json({ message: "server error" });
  }
};