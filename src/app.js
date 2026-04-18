const dotenv=require('dotenv')
dotenv.config();
const cookieParser=require('cookie-parser');
const express=require('express');

const authRoute=require('./routes/auth.routes');
const musicRoute=require('./routes/music.routes');



const app=express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth',authRoute);
app.use('/api/music',musicRoute);


module.exports=app;