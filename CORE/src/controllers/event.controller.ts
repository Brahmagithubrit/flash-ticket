import { Request, Response } from "express";
import {event} from "../models/event.model"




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
