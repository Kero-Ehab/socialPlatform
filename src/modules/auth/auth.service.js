import { compare,hash } from "../../utils/hash/hash.js";
import {generateToken , verifyToken } from "../../utils/token/token.js"
import OTP from '../../DB/models/otp.model.js'
import User, { providers } from "../../DB/models/user.model.js";
import Randomstring from "randomstring"
//import { options } from "joi";
import { emailEmitter } from "../../utils/emails/emailEvent.js";
//import { eventEmitter } from "../../utils/emails/emailEvent.js";
import { subjects } from "../../utils/emails/sendEmail.js";
import { OAuth2Client } from "google-auth-library";
import { encrypt } from "../../utils/encryption/encryption.js";




export const register = async (req ,res , next) =>{

    
    const { email , otp } = req.body;

    const otpExist = await OTP.findOne({ email , otp});
    if(!otpExist){
        return next(new Error("Invalid OTP" , { cause: 400 }));
    }
    
    const user = await User.create({
        ...req.body,
        //password: hash({ plainText: req.body.password }),
        isActivated: true,
    });
    // return res.status(200).json({success:true , message: "Registration successful" , user });
    

    /*
    await User.create({
        ...req.body,
        password: hash({ plainText: password }),
        phone: encrypt({ plainText: phone }),
        isActivated: false
    });
    // email link
    //eventEmitter.emit('sendEmail', email);
    */
    return res.status(201).json({ success: true, message: "User created successfully. Please check your email to activate your account." });
    
};




/*
export const login = async (req ,res ,next) =>{
    const {email , password} = req.body;
    const user = await User.findOne({email});
    if(!user) return next(new Error("User not found" , {cause:400}));
    if(!user.isActivated) return next (new Error("Account not activated. Please check your email." , { cause:400 }));
    if(! await compare({ plainText:password , hash:user.password })){
        return next(new Error ("Incorrect password" , {cause:400}));
    }
    if(user.isDeleted){
        user.isDeleted = false ;
        await user.save();
    }
    return res.status(200).json({
        sucess: true,
        message: "Login sucessful",
        access_token: generateToken({
            payload:{id: user._id},
            options:{
                expiresIn:process.env.ACCESS_TOKEN_EXPIRE,
            },
        }),
        refresh_token:generateToken({
            payload:{id: user._id},
            options:{
                expiresIn:process.env.REFRESH_TOKEN_EXPIRE,
            },
        })
    })
}
*/


/*
export const verify = async (req , res , next) =>{
    const {email} = req.body;
    const user = await User.findOne({email})
    if(user) return next(new Error("Email is already exists" , {cause:400}));

    const otp = Randomstring.generate({ length:5 , charset: "alphanumeric"});
    const savedOTP = await OTP.create({email , otp})
    eventEmitter.emit( 'sendEmail' , email, otp, subjects.register )
    res.status(200).json({success:true , message:"OTP sent successfully"});
}
*/

/*
export const forgetPassword = async (req ,res , next) =>{
    const email = req.body;
    const user = await User.findOne({email , isDeleted:false , isActivated:true})
    if(!user) return next(new Error("User is not found" , {cause:400}))

    const otp = Randomstring.generate({length:5 , charset: "alphanumeric"});
    const savedOTP = await OTP.create({email,otp});
    eventEmitter.emit('sendEmail' , email,otp , subjects.resetPass);
    res.status(200).json({success:true , message: "OTP sent successfully"});
    
}
*/

/*
export const resetPassword = async (req ,res , next ) =>{
    const {email , otp} = req.body;
    const user = await User.findOne({email , isDeleted:false , isActivated:true});
    if(!user) return next (new Error("User not found" , {cause:400}));
    const otpExist = await OTP.findOne({email , otp});
    if(!otpExist) return next (new Error("Invalid OTP" , {cause:400}))
    user.password = hash({plaintext: req.body.password});
    await user.save();
    res.status(200).json({success:true , message: "Password reset successful"})
}
*/

/*
export const newAccessToken = async (req ,res , next) =>{
    const {refreshToken} = req.body;
    const payload = verifyToken({token:refreshToken});
    const user = await User.findById(payload.id);
    if(!user) return next(new Error("User not found" , {cause:400}))
    res.status(200).json({
        success:true , message:"New access token generated successfully",
        newAccessToken:generateToken({
            payload:{id:user._id},
            options:{
                expiresIn:process.env.ACCESS_TOKEN_EXPIRE,
            }
        })
    })
}
*/

/*

export const loginWithGmail = async (req ,res ,next) =>{



    const {idToken} = req.body;
    const client = new OAuth2Client();
    async function verify() {
    const ticket = await client.verifyIdToken({
        idToken,
        audience: process.env.CLIENT_ID,  // Specify the WEB_CLIENT_ID of the app that accesses the backend
      // Or, if multiple clients access the backend:
      //[WEB_CLIENT_ID_1, WEB_CLIENT_ID_2, WEB_CLIENT_ID_3]
    });
    const payload = ticket.getPayload();
    return payload
    //const userid = payload['sub'];
    // If the request specified a Google Workspace domain:
    // const domain = payload['hd'];
    }
    //verify().catch(console.error);
    const payload = await verify();
    const {email_verified, email, name, picture} = userData ;
    if(!email_verified) return next (new Error("Email is invalid" , {cause:400}))
    const user = await User.create({
            email, 
            userName:name,
            isActivated:true,
            provider:providers.system,
        })
    



    res.status(200).json({
        success:true,
        message:"New access token generated successfully",
        newAccessToken: generateToken({
            payload:{id: user._id},
            options:{
                expiresIn: process.env.ACCESS_TOKEN_EXPIRE
            }
        })
    })




}
*/






/////////////////////////////////////////
/////////////////////////////////////////
/////////////////////////////////////////



export const sendOTP =  async (req ,res, next)=>{
    const {email}= req.body
    //check user
    const user = await User.findOne({email})
    if(user) return next(new Error("User already exist!"))

    //generate OTP
    const otp = Randomstring.generate({ length:5 , charset: "alphanumeric"});
    //save otp
    const savedOTP = await OTP.create({email , otp})
    //eventEmitter.emit( 'sendEmail' , email, otp, subjects.register )
    emailEmitter.emit( 'sendEmail' , email, otp, subjects.register )
    res.status(200).json({success:true , message:"OTP sent successfully!"});
    
}



export const forgetPassword = async(req, res, next)=>{
    //data
    const {email }= req.body;
    //const user = await User.findOne({email, isActivated:true, freezd:false});
    
    const user = await User.findOne({email, isActivated:true});

    if(!user) return next(new Error("User not found!" , {cause:404} ));
    const otp = Randomstring.generate({length:5,charset:"alphanumeric"});
    await OTP.create({email,otp});
    emailEmitter.emit("sendEmail" , email, otp, subjects.resetPass); 
    res.status(200).json({success:true , message: "OTP sent successfully"});

}

export const resetPassword = async(req, res, next) =>{
    const {email, otp, password}= req.body;
    const user = await User.findOne({email, isActivated:true});
    if(!user) return next(new Error("User not found!" , {cause:404}));

    const otpExist = await OTP.findOne({otp,email})
    if(!otpExist) return next(new Error("Invalid OTP!", {cause:400}));
    
    //user.password= hash({plainText:password})
    user.password=password
    await user.save();

    return res.json({success:true, message:"Try to login now"})
}

export const login = async(req, res, next)=>{
    const {email, password}= req.body;
    const user = await User.findOne({email});
    if(!user) return next(new Error("Invalid email!" , {cause:400}));
    if(!user.isActivated) return next(new Error("You must acctivate your account first!", {cause:400}))
    if(!compare({plainText: password, hash: user.password}))
        return next(new Error("Invalid password!", {cause:400}))
    //user.isLoggedIn = true;
    //user.freezed=false;
    await user.save()
    return res.status(200).json({
        success:true,
        message:"Success login",
        access_token: generateToken({
            payload:{id:user._id,email:user.email},
            options:{expiresIn:process.env.ACCESS_TOKEN_EXPIRE}
        }),
        refresh_token: generateToken({
            payload:{id:user._id,email:user.email},
            options:{expiresIn:process.env.REFRESH_TOKEN_EXPIRE}
        
        })
    });
}




// request new access token

export const new_access = async(req, res, next)=>{
    const {refresh_token}=req.body

    const payload = verifyToken({token: refresh_token})
    const user = await User.findById(payload.id)
    if(!user)return next(new Error("User not found!" , {cause:404})); 
    
    const access_token = generateToken({
            payload:{id:user._id,email:user.email},
            options:{expiresIn:process.env.ACCESS_TOKEN_EXPIRE}
        });  
    
    return res.json({success: true, results: {access_token}})


}




export const loginWithGmail = async(req, res, next)=>{

    const {idToken} = req.body;

    const client = new OAuth2Client();



    async function verify() {
    const ticket = await client.verifyIdToken({
        idToken,
        audience: process.env.CLIENT_ID,  // Specify the WEB_CLIENT_ID of the app that accesses the backend
      // Or, if multiple clients access the backend:
      //[WEB_CLIENT_ID_1, WEB_CLIENT_ID_2, WEB_CLIENT_ID_3]
    });
    }
    const userData = await verify();
    const  {email_verified, email, name, picture} = userData;
    
    if(!email_verified) return next(new Error("Email is invalid!"));

    const user = await User.create({
        email, 
        userName:name, 
        isActivated:true, 
        provider:providers.google
    })

    const access_token = generateToken({
        payload:{id:user._id, email:user.email},
        options:{expiresIn: process.env.ACCESS_TOKEN_EXPIRE},
    })

    const refresh_token = generateToken({
        payload:{id:user._id, email:user.email},
        options:{expiresIn: process.env.REFRESH_TOKEN_EXPIRE},
    })


return res.json({success: true, results:{access_token,refresh_token}})

}


























