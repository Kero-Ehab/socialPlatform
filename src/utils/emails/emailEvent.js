import { EventEmitter } from "events";
import sendEmails, { subjects } from "./sendEmail.js";
import { signup } from "./generateHTML.js";
import JWT from "jsonwebtoken"



//export const eventEmitter = new EventEmitter();
export const emailEmitter = new EventEmitter();


emailEmitter.on("sendEmail", async(email,otp,subject)=>{
    //login send email
    const token = JWT.sign({email}, process.env.JWT_SECRET);
    await sendEmails({
        to: email,
        subject,
        html:signup(otp),
    });
});



//final
/*
eventEmitter.on('sendEmail' , async(email , otp , subject) =>{
    const isSent = await sendEmails({to:email , subject , html:signup(otp)});
    if (!isSent){
        return next(new Error("Failed to send activation email" , {cause:500}));
    }
})
*/


/*
eventEmitter.on('sendEmail', async (email, otp, subject, callback) => {
    try {
        const isSent = await sendEmails({ to: email, subject, html: signup(otp) });
        if (!isSent) {
            throw new Error("Failed to send activation email");
        }
        callback(null, true); // النجاح
    } catch (err) {
        callback(err, null); // الفشل
    }
});

*/