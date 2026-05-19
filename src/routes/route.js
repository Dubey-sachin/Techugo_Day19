const express =require('express')
const twilio =require('twilio');

const router=express.Router();

const accountSid=process.env.ACCOUNT_SID
const authToken=process.env.AUTH_TOKEN

const client= new twilio(accountSid,authToken)

router.post('/send-sms', async (req,res)=>{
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

router.post('/send-whatsapp',async(req,res)=>{
    const {to,message}=req.body;
    try {
        const result =await client.messages.create({
        body:message,
        from:process.env.TWILIO_WHATSAPP_NUMBER,
        to: to
    })

    res.status(200).json({
            sid:result.sid,
            message:"whatsapp message sent successfully"
        })

    } catch (error) {
        res.status(500).json({
            
            message:"whatsapp message failed",
            error:error.message
        })
    }
})

module.exports=router;