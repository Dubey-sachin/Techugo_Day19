const dotenv=require('dotenv');
dotenv.config();
const express=require('express');
const twilio =require('twilio');

const app=express();
app.use(express.json());

const accountSid=process.env.ACCOUNT_SID
const authToken=process.env.AUTH_TOKEN

const client= new twilio(accountSid,authToken)

app.post('/send-sms', async (req,res)=>{
   const {to, message}=req.body;
   try {
        const result= await client.messages.create({
            body:message,
            from:process.env.TWILIO_PHONE_NUMBER,
            to:to
        })
        res.status(200).json({
            sid:result.sid,
            message:"sms sent successfully"
        })
   } catch (error) {
    res.status(500).json({
            
            message:"sms failed",
            error:error.message
        })
   }
})


app.listen(3000,()=>{
    console.log("server is running on port 3000")
})
