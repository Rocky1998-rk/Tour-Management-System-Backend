import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import cors from 'cors'
import cookieParser from 'cookie-parser'

import tourRoute from './Routes/tours.js';
import userRoute from './Routes/users.js';
import authRoute from './Routes/auth.js';
import reviewRoute from './Routes/reviews.js';
import bookingRoute from './Routes/booking.js';



dotenv.config({ quiet: true })

const app = express()
const port = process.env.PORT || 8000

// Database Connection
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
         console.log("MongoDB database connected")
        
    } catch (err) {
        console.log("MongoDB database connection failed", err.message)
    }
}


// Middleware
app.use(express.json())

app.use(cors({
     origin:["https://tour-management-system-sepia.vercel.app", "http://localhost:3000", "http://localhost:4000"],
     credentials:true,
     methods:["GET","POST","PUT","PATCH","DELETE"],
     exposedHeaders:["Authorization"],
     
}))

app.use(cookieParser())

app.use('/api/v1/tours', tourRoute)
app.use('/api/v1/users', userRoute)
app.use('/api/v1/auth', authRoute)
app.use('/api/v1/review', reviewRoute)
app.use('/api/v1/booking', bookingRoute)



app.listen(port, () => {
    connectDB();
    console.log('server listening on port', port);
});