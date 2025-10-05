
import { model, Schema } from 'mongoose' ;
import { hash } from '../../utils/hash/hash.js';




export const defaultProfilePicture =  
    "DefaultProfileImage.png";
export const defaultSecureURL = 
    "https://res.cloudinary.com/dulhbdhpp/image/upload/v1758549315/DefaultProfileImage_fchkr5.png"

export const defaultPublicId = 
    "DefaultProfileImage_fchkr5"





export const roles ={
    superadmin:"superadmin",
    admin:"admin",
    user:"user",
}

export const providers={
    google:"google",
    system:"system"
}


const userSchema = new Schema({
    
    email:{
        type:String,
        required:true,
        unique:[true,"Emial already exists"],
        lowercase:true,
        match:/^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/
    },
    password:{
        type:String,
        required:(data) =>{
            return data?.provider == providers.system ? true : false 
        }
    },
    userName:{
        type:String,
        required:true,
        minlength:3,
        maxLength:15,
    },
    isActivated:{
        type:Boolean,
        default:false,
    },
    changedAt:{
        type:Date,
    },
    isDeleted: { 
        type: Boolean, 
        default: false 
    },
    role:{
        type: String,
        enum: Object.values(roles),
        default:roles.user,
        lowercase:true
    },
    changedAt:{type:Date},
    isDeleted:{type:Boolean , default:false},
    provider:{type:String , enum:Object.values(providers),default:providers.system},
    tempEmail: {type:String ,default:null},
    //profilePicture:{type:String, default:defaultProfilePicture}, //default , required
    profilePicture:{
        secure_url:{type:String, default:defaultSecureURL }, 
        public_id: {type: String, default:defaultPublicId} 
    },
    coverPictures:[String],
})

userSchema.pre("save", function(next) {

    if(this.isModified("password")){
        this.password=hash({plainText:this.password});
    }
    
    return next();
})



const User = model( "User" , userSchema );
export default User;