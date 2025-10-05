
import User, { defaultProfilePicture, defaultPublicId, defaultSecureURL } from "../../DB/models/user.model.js"

import { encrypt , decrypt } from "../../utils/encryption/encryption.js"
import { compare , hash } from "../../utils/hash/hash.js"
import { generateToken , verifyToken } from "../../utils/token/token.js"
import { verifyEmail } from "../../utils/emails/generateHTML.js"
import sendEmails from "../../utils/emails/sendEmail.js"
import { asyncHandler } from "../../utils/errorHandeling/asyncHandler.js"
import cloudinary from "./../../utils/file uploading/cloudinary.config.js"
import fs from "fs"

import path from 'path'


//verifyToken 








export const profile = asyncHandler( async(req , res , next) =>{
    const {user} = req;
    const phone = decrypt({ cipherText: user.phone });
    return res.status(200).json({ ...user , phone })
})




export const updateProfile = asyncHandler(async (req ,res , next) => { 

    if (req.body.phone){
        req.body.phone = encrypt({ plainText: req.body.phone})
    }
    
    const updateProfile = await User.findByIdAndUpdate(
        req.user._id, 
        { ...req.body, changedAt: Date.now() },
        { new: true, runValidators: true },);
    
    return res.status(200).json({ success: true, message: "Profile updated successfully", updateProfile });
})




export const updatePassword = asyncHandler(async (req, res, next) => {
    const { oldPassword, password } = req.body;
    if (!await compare({ plainText: oldPassword, hash: req.user.password })) return next(new Error("Incorrect password", { cause: 400 }));
    const hashPassword = hash({ plainText: password });
    const user = await User.findByIdAndUpdate(req.user._id, { password: hashPassword, changedAt: Date.now() }, { new: true, runValidators: true });
    return res.status(200).json({ success: true, message: "Password updated successfully", user });
})


export const freezeAccount = asyncHandler(async (req ,res ,next)=>{
    const user = await User.findByIdAndDelete(
        req.user._id , 
        {isDelete:true,changedAt: Date.now()},
        {new:true , runValidators:true},)
    return res.status(200).json({success:true , message:"Password updated successfully" , user});    
})



export const updateEmail = asyncHandler(async(req,res,next)=>{
    const {email , password} = req.body;
    const user = await User.findById(req.user._id);
    if(!user) return next(new Error("User not found" , {cause:400}));
    if(!await compare({plainText: password, hash:user.password}))
        return next(new Error("Incorrect Password" , {cause:400}));
    user.tempEmail = email;
    await user.save();
    const token = generateToken({payload:{id:user._id , email}});
    const url = `http://localhost:3000/user/verify-email/${token}`;
    const html = verifyEmail(url);
    await sendEmails({to:email, subject:"Verify Email", html});
    return res.status(200).json({success: true , message: "verification sent successfully"});


})


export const verifySecondEmail = asyncHandler(async(req ,res ,next) =>{
    const {token} = req.params;
    //verifyEmail

    const {id, email}= verifyToken({token});
    //const {id, email}= verifyEmail({token});
    console.log({token})
    const user = await User.findById(id);
    if(!user) return next(new Error("User not found" , {cause:400}));
    console.log({user})
    user.email = user.tempEmail;
    user.tempEmail= null;
    await user.save();
    return res.status(200).json({success:true , message:"Email updated successfully"});
})




/*export  const profilePicture = asyncHandler(async (req , res , next) =>{


    const user = await User.findByIdAndUpdate(
        req.user._id, 
        {
            profilePicture:req.file.path,
        },
        {
            new:true,
        }
)
    // req.file
    return res.json({success: true, results:{user}})

*/

    /*
    const user = await User.findByIdAndUpdate(
        req.user._id , 
        {profilePicture: req.file.path} , 
        {new:true , runValidators:true})
    return res.status(200).json({
        success:true ,
        message: "Profile picture updatted successfully" ,
        user })    
    */

//})


export  const profilePicture = asyncHandler(async (req , res , next) =>{

    // req.file
    const user = await User.findById(req.user._id)
    
    // upload file in cloudinary req.file.path
    const {secure_url, public_id} = await cloudinary.uploader.upload(
        req.file.path,
        {
            folder:`users/${user._id}/profilePictures`
        }
    
    );
    
    
    //save link + public_id in user document 
    
    user.profilePicture = {secure_url, public_id}

    await user.save();
    return res.json({success: true, results:{user}});




    /*
    const user = await User.findByIdAndUpdate(
        req.user._id , 
        {profilePicture: req.file.path} , 
        {new:true , runValidators:true})
    return res.status(200).json({
        success:true ,
        message: "Profile picture updatted successfully" ,
        user })    
    */

})



export const coverPictures = asyncHandler(async ( req ,res , next) =>{
    

    const user = await User.findById(req.user._id);
    user.coverPictures = req.files.map((file) => file.path)
    await user.save()
    return res.json({sucess:true, results:{user}})
})


export const testFileds = asyncHandler(async(req, res, next)=>{

})


/*
export const deleteProfilePicture = asyncHandler(async (req, res, next) => {
    const user = await User.findById(req.user._id);

    const imagPath = path.resolve(".", user.profilePicture)
    fs.unlinkSync(imagPath);

    user.profilePicture= defaultProfilePicture;
    await user.save();

    return res.json({success: true, reesults:{user} })
})
*/




export const deleteProfilePicture = asyncHandler(async (req, res, next) => {
    const user = await User.findById(req.user._id);

    // delet image from cloudinary

    const results = await cloudinary.uploader.destroy(user.profilePicture.public_id)

    if(results.result == "ok"){
    user.profilePicture= {
        public_id: defaultPublicId,
        secure_url: defaultSecureURL
    };
    await user.save();
    }
    return res.json({success: true, results, user })
})
