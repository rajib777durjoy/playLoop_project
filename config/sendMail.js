
import  nodemailer  from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
const transporter = nodemailer.createTransport({
    service: 'Gmail',
    port: 465,
    secure: true, // true for 465, false for other ports
    auth: {
        user: process.env.USER,
        pass: process.env.PASSWORD,
    },
});

// Wrap in an async IIFE so we can use await.
const sendMail = async (to,otp) => {
 
        await transporter.sendMail({
            from:process.env.USER,
            to:to,
            subject: "Reset your password",
           
            html:`<p>your otp for password reset is <b>${otp}</b> It expires in 5 minutes. </p>`, // HTML body
        });

        console.log("Message sent:", info.messageId);
    
}

export default sendMail


