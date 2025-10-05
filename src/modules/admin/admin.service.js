







import { asyncHandler } from "../../utils/errorHandeling/asyncHandler.js";

import User from "../../DB/models/user.model.js"
import Post from "../../DB/models/post.model.js"


export const getAll = asyncHandler(async(req, res, next )=>{
    


    const results = await Promise.all([
        User.find(),
        Post.find(),
    ])


    return res.json({success: true , results});

})



export const changeRole = asyncHandler(async(req, res, next)=>{
    
    const {userId, role} = req.body;


    const user = await User.findOneAndUpdate({_id: userId}, {role});


    return res.json({success:true})
})







