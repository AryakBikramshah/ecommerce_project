import nodemailer from 'nodemailer';
import { nodemailer_config } from '../config/config.js';

// Create a transporter object using SMTP transport
const transporter =  nodemailer.createTransport({
    host: nodemailer_config.SMTP_HOST,
    port: nodemailer_config.SMTP_PORT,
    secure:true,
    service: nodemailer_config.SMTP_SERVICE,
    auth:{
        user:nodemailer_config.SMTP_USER,
        pass: nodemailer_config.SMTP_PASS
    }
})

export const sendEmail = async ({to,subject,html,cc=null,bcc=null}) =>{
    const option = {
            to:to,
            from:'aryakshah12345@gmail.com',
            text:'hello this is test email from nodemailer',
            html:html,
            subject:subject
        }
    try {
        await transporter.sendMail(option)
    } catch (error) {
        console.log("Error sending email:", error);
    }
}