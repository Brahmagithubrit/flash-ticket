import { Router } from "express"
import { getAllEvents, handleCreateEvent, reserveEvent } from "../controllers/event.controller";
import { authenticate } from "../middlewares/auth.middleware";

const EventRouter = Router(); 
EventRouter.post("/createEvent",authenticate, handleCreateEvent)
EventRouter.get("/getEvents", getAllEvents) 
EventRouter.post ("/reserve/:id" ,authenticate, reserveEvent )


export default EventRouter 

