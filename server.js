import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectToDb from "./config/mongodb.js";
import authRouter from './routes/authRoutes.js'
import userRouter from "./routes/userRoutes.js";
const app = express()
const port = process.env.PORT||5000

app.use(express.json());
app.use(cookieParser())
const allowedOrigins=['']
app.use(cors({allowedOrigins,credentials:true}))
connectToDb();
app.get('/', (req, res) => res.send('Api working!'))
app.use('/api/auth',authRouter)
app.use('/api/user',userRouter)

app.listen(port,()=>{
console.log(`Server has started on ${port} `)
})