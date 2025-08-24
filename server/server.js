import express from 'express';

import cors from 'cors';

import 'dotenv/config'
import { clerkMiddleware, requireAuth } from '@clerk/express'
import aiRouter from './routes/aiRoutes.js';

import connectCloudinary from './configs/cloudinary.js'; 
import userRouter from './routes/userRoutes.js';

const app=express();
app.use(clerkMiddleware())
 
app.use(cors());
connectCloudinary();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/',(req,res)=>{
    res.send('Server is live')
})
const port=process.env.PORT || 3000;
app.use('/api/ai', requireAuth({ clockSkew: 30 }), aiRouter);
app.use('/api/user', requireAuth({ clockSkew: 30 }), userRouter);


app.listen(port,()=>{
    console.log(`Server is listening on port ${port}`)
})

