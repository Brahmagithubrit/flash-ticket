import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes"
import EventRouter from "./routes/event.routes";
import { connectDb } from "./db/db.connect";
import { connectRedis } from "./db/redis.connect";
import { syncRedisWithDb } from "./services/sync.services";
import "./redis/expire.listener";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json());
app.use(cors()); 
app.use("/api/auth", authRoutes)
app.use("/api/event", EventRouter)



app.get("/", (req: Request, res: Response) => {
    
        res.send("app is up and running");
        });


const startServer = async () => {   
    try {

        await connectDb();
        await connectRedis();
        await syncRedisWithDb(); 

        app.listen(PORT, () => {
            
        console.log("app is running on port", PORT);
        });

    } catch (e) {
        console.error(e)
        process.exit (1)
    }
}
startServer();