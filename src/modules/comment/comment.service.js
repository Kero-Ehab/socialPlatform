import { asyncHandler } from "../../utils/errorHandeling/asyncHandler.js";
import cloudinary from "../../utils/file uploading/cloudinary.config.js";

import Post from "../../DB/models/post.model.js";
import Comment from "../../DB/models/comment.model.js";

import { roles } from "../../DB/models/user.model.js";


export const createComment = asyncHandler(async (req,res,next)=>{
    const {text} = req.body;
    const {postId} = req.params;
    let image
    const post = await Post.findOne({_id:postId, isDeleted:false})
    if(!post) return next(new Error("Post not found!", {cause:404}))

    if(req.file){

        //upload cloudinary
        const {secure_url, public_id} = await cloudinary.uploader.upload(
            req.file.path,
            {
                folder: `${process.env.CLOUD_FOLDER_NAME}/users/${post.user}/posts/${post.cloudFolder}/comments`
            }
        )
        image = {secure_url, public_id};
    }

    const comment = await Comment.create({
        text,
        image,
        user: req.user._id,
        post:postId,
    })

    return res.json({success:true, results: {comment}})
})




export const updateComment = asyncHandler(async(req, res, next)=>{


    const {text} = req.body;
    const {id} = req.params;
    let image

    
    const comment = await Comment.findOne({_id:id, isDeleted:false})
    if(!comment) return next(new Error("comment not found!", {cause:404}))



    const post = await Post.findOne({_id:comment.post, isDeleted:false})
    if(!post) return next(new Error("Post not found!", {cause:404}))

    if(comment.user.toString() != req.user._id.toString()){
        return next(new Error ("Not authorizatioed to update!", {cause:403}))
    }


    if(req.file){

         //delete previous images
        if(comment.image){
            await cloudinary.uploader.destroy(comment.image.public_id);
        }

        
        
        //upload cloudinary
        const {secure_url, public_id} = await cloudinary.uploader.upload(
            req.file.path,
            {
                folder: `${process.env.CLOUD_FOLDER_NAME}/users/${post.user}/posts/${post.cloudFolder}/comments`
            }
        )
        image = {secure_url, public_id};
        
        
        comment.image = image

    }


    comment.text=text? text : comment.text
    await comment.save();

    return res.json({success:true, results: {comment}})



})







export const deleteComment = asyncHandler(async (req, res, next)=>{
    

    
    
    const {id} = req.params;
    

    
    const comment = await Comment.findOne({_id:id, isDeleted:false})
    if(!comment) return next(new Error("comment not found!", {cause:404}))

    const post = await Post.findOne({_id:comment.post, isDeleted:false})
    if(!post) return next(new Error("Post not found!", {cause:404}))


    //user who create the comment
    const commentOwner = comment.user.toString() == req.user._id.toString();
    // user who owns the post
    const postOwner = post.user.toString() == req.user._id.toString();
    // admin
    const admin = req.user.role ==  roles.admin;
    //const admin = req.user.role ==  "admin";    

    if(!commentOwner && !postOwner && !admin) 
        return next (new Error("Not allowed to delete!", {cause:404}));

    comment.isDeleted = true;
    comment.deletedBy= req.user._id;


    await comment.save();


    return res.json({success: true , results: {comment}})
})







export const getComment = asyncHandler (async(req, res, next)=>{
    const { postId } = req.params;
    const post = await Post.findOne({ _id: postId, isDeleted: false });
    if (!post) return next(new Error("Post not found", { cause: 404 }));
        
    const comments = await Comment.find({
        post:postId, 
        isDeleted:false,
        parentComment:{$exists:false},
    }).populate("replies")
    
    return res.json({success: true , results: {comments}})

})






export const likeUnLikeComment = asyncHandler(async(req, res, next)=>{


// req.user
    const {id} = req.params;
    const userId = req.user._id;
    const comment = await Comment.findOne({_id:id, isDeleted:false});
    if(!comment) return next(new Error("Comment not found", {cause:404}))

    const userExists = comment.likes.find((user) => user.toString() == userId.toString())

    if(!userExists){
        comment.likes.push(userId);
        await comment.save();
    }else{
        comment.likes = comment.likes.filter((user) => user.toString() != userId.toString())
        await comment.save();
    }


    //const populatedPost = await Post.findOne({_id: id, isDeleted:false}).populate({path: "likes", select:"userName profilePicture.secure_url" })


    return res.json({success: true, results:{comment}});



}) 



export const addReply = asyncHandler(async(req, res, next)=>{


    const { postId, id } = req.params;
    const { text } = req.body;
    const comment = await Comment.findOne({ _id: id, post: postId, isDeleted: false });
    if (!comment) return next(new Error("Comment not found", { cause: 404 }));
    const post = await Post.findOne({ _id: postId, isDeleted: false });
    if (!post) return next(new Error("Post not found", { cause: 404 }));

    let image;
    if (req.file) {
        const { secure_url, public_id } = await cloudinary.uploader.upload(req.file.path, {
            folder: `${process.env.FOLDER_NAME}/users/${post.user}/posts/${post.cloudFolder}/comments/${comment._id}`
        });
        image = { secure_url, public_id };
    }
    const reply = await Comment.create({ 
        ...req.body,
        image,
        user: req.user._id,
        post: postId,
        parentComment:comment._id,
    })
    
    
    
    
    return res.status(200).json({ success: true, results:{reply} })




})














export const hardDeleteComment = asyncHandler(async(req, res, next)=>{

    const {id}= req.params;

    
    const comment = await Comment.findById(id)
    if(!comment) return next(new Error("comment not found!", {cause:404}))

    
    const post = await Post.findById(comment.post)
    if(!post) return next(new Error("Post not found!", {cause:404}))
    



    //user who create the comment
    const commentOwner = comment.user.toString() == req.user._id.toString();
    // user who owns the post
    const postOwner = post.user.toString() == req.user._id.toString();
    // admin
    const admin = req.user.role ==  roles.admin;
    //const admin = req.user.role ==  "admin";    

    if(!commentOwner && !postOwner && !admin) 
        return next (new Error("Not allowed to delete!", {cause:404}));

    await comment.deleteOne();

    return res.status(200).json({ success: true, message: "Comment deleted successfully" })

})