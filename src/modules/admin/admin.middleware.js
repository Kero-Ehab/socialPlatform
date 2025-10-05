

import User, { roles } from "../../DB/models/user.model.js"


export const canChangeRole = async(req, res, next)=>{
    const allRoles = Object.values(roles);
    console.log({allRoles});

    const userReq = req.user;
    const targetUser = await User.findById(req.body.userId) 


    const userReqRole = userReq.role;
    const targetUserRole = targetUser.role;


    const userReqIndex = allRoles.indexOf(userReqRole);
    const targetUserIndex = allRoles.indexOf(targetUserRole);


    const canModify = userReqIndex < targetUserIndex;

    if(!canModify) return next(new Error ("You are not allowed to modify thr role!"))

    return next();
} 

