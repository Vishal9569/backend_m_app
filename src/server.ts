import app from "./app"
import dbConnect from "./config/db";

dbConnect();
const PORT =process.env.PORT ?  parseInt(process.env.PORT) : 5000;

app.listen(PORT , ()=> console.log(`Server is listen on ${PORT}`))