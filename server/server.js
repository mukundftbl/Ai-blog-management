import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectDB from './configs/db.js';
import adminRouter from './routes/adminRoutes.js';
import blogRouter from './routes/blogRoutes.js';

//create app
const app=express();

//connectDb function
await connectDB();

//we will add cors and json in app
//Middlewares
app.use(cors())
app.use(express.json()) // all request will be passed by json method

//Routes
app.get('/', (req,res)=> res.send("API is working"))//we can send req and res but here we are sharing only response
app.use('/api/admin', adminRouter)
app.use('/api/blog',blogRouter)

const PORT = process.env.PORT || 3000;//we will use port number in env or 3000


app.listen(PORT,()=>{
  console.log('Server is running on port'+PORT)
})

export default app;