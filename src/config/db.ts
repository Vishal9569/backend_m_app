import { log } from "console"
import mongoose from "mongoose"

const dbConnect = async()=>{
      try {
        const con = mongoose.connect(process.env.MongoDB as string)
         console.log("DB connected:")
      } catch (error) {
        console.log("Error in DB connection : " , error)
        process.exit(1);
      }
}

export default dbConnect;