const dotenv=require('dotenv');
dotenv.config();
const express=require('express');
const router=require('./src/routes/route.js')


const app=express();
app.use(express.json());

app.use('/twilio',router);




app.listen(3000,()=>{
    console.log("server is running on port 3000")
})
