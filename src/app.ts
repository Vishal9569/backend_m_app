import express from "express"
import cors from "cors"
import env from "dotenv"


env.config();
const app = express();

app.use(cors());  
app.use(express.json())
  



app.get("/health" , (req ,res)=>{
     res.send("health ok! ");
})

export default app;