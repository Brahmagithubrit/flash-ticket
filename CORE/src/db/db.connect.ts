import mongoose from "mongoose";

export const connectDb = async () => {
   await  mongoose.connect(process.env.MONGO_URI as string)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));
}
 
