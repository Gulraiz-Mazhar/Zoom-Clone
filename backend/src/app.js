import express from 'express';
import {createServer} from 'node:http';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config({ path: './src/.env' });
import {connectToSocket} from './controllers/SocketManager.js';
import userRoutes from './routes/users.routes.js';

const app=express();
const server=createServer(app);
const io=connectToSocket(server);

app.set('port',(process.env.PORT || 8080));
app.use(cors());
app.use(express.json({limit:"40kb"}))
app.use(express.urlencoded({limit:"40kb", extended:true}))

//to support the updates and old versions we use the api like this
app.use('/api/v1/users',userRoutes);

const start=async()=>{

    const connectionDb = await mongoose.connect(process.env.MONGODB_URL);
    console.log(`MONGO Connected DB HOst: ${connectionDb.connection.host}`)

    server.listen(app.get('port'),()=>{
        console.log("App is listening on PORT 8080");
    })
}

start();