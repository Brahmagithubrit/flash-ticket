import { Router } from "express"
import { getAllEvents, handleCreateEvent } from "../controllers/event.controller";

const EventRouter = Router(); 
EventRouter.post("/createEvent", handleCreateEvent)
EventRouter.get("/getEvents", getAllEvents) 


export default EventRouter 

