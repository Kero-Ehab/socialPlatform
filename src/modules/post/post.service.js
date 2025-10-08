import { asyncHandler } from "../../utils/errorHandeling/asyncHandler.js";
import cloudinary from "../../utils/file uploading/cloudinary.config.js";
import  Post  from "../../DB/models/post.model.js";
import { nanoid } from "nanoid";
import { roles } from "../../DB/models/user.model.js";
import { response } from "express";
import Comment from "../../DB/models/comment.model.js";


export const createPost = asyncHandler(async (req, res, next)=>{
    const {text} = req.body

    let images = [];
    let cloudFolder;
    if(req.files.length){
        cloudFolder = nanoid();
        for(const file of req.files){
            const {secure_url, public_id} = await cloudinary.uploader.upload(
                file.path,
                {folder: `${process.env.CLOUD_FOLDER_NAME}/users/${req.user._id}/posts/${cloudFolder}`}
            )
            images.push({secure_url, public_id})
        }
    }


    const post = await Post.create({
        text,
        images,
        cloudFolder,
        user: req.user._id,
    })



    return res.json({success: true, results:{post}})
})










export const updatePost = asyncHandler (async (req, res, next)=>{
    const {text} = req.body
    const {id} = req.params;


    const post = await Post.findOne({_id: id, user: req.user._id});


    if(!post) return next (new Error ("Post not found!", {cause:404}))



    let images = [];
    if(req.files.length){

         // delete previous images from cloudinary
        if(post.images.length){
            for (const image of post .images){
                const results = await cloudinary.uploader.destroy(image.public_id)
                console.log(results);
            }
        }


        for(const file of req.files){
            const {secure_url, public_id} = await cloudinary.uploader.upload(
                file.path,
                {folder: `${process.env.CLOUD_FOLDER_NAME}/users/${req.user._id}/posts/${post.cloudFolder}`}
            )
            images.push({secure_url, public_id})
        }

    
        post.images = images ;

    
    
    }


    post.text = text ? text : post.text

    await post.save();





    return res.json({success: true, results:{post}})
})






export const freezePost = asyncHandler(async (req, res, next)=>{
    const { id} = req.params

    const post = await Post.findById(id)
    if(!post) return next (new Error ("Post not found!", {cause:404}))


    if(post.user.toString() == req.user._id.toString() || 
        req.user.role == roles.admin )
        {
            post.isDeleted = true;
            post.deletedBy = req.user._id; 
    }
    await post.save();
    return res.json({success:true, results:{post}})

})






export const unfreezePost = asyncHandler(async(req, res, next)=>{
    const {id} = req.params
    const post = await Post.findOneAndUpdate(
        {
            _id:id, 
            isDeleted:true, 
            deletedBy:req.user._id},
        {
            isDeleted:false,
            $unset:{deletedBy:null}
        },
        {
            new: true, runValidators:true,
        }
    )
    
    if(!post) return next(new Error("Post not found!", {cause:404}))

    return res.json({success:true, results:{post}})

})




export const getPost = asyncHandler(async (req, res, next)=>{

    const post = await Post.findOne({
        _id: req.params.id, 
        isDeleted:false
    }).populate([{path: "user", select:"userName profilePicture.secure_url"},
                {
                    path:"comments", 
                    select: "text image createdAt", 
                    match:{parentComment:{$exists:false}, isDeleted:false},
                    populate:[
                        {path: "user", select:"userName profilePicture.secure_url"},
                        {path:"replies"},

                    ],
                }
    ])

    if(!post) return next(new Error("Post not found!", {cause:404}));
    

    console.log({post})
    //const comments = await Comment.find({post: post._id, isDeleted:false});



    //return res.json({success: true, results:{post, comments}})
    return res.json({success: true, results:{post}})
})





export const allActivePosts = asyncHandler(async(req, res, next)=>{





    // let posts;
    // if(req.user.role == roles.admin){
    //     posts = await Post.find({isDeleted:false}).populate({
    //         path:"user",
    //         select:"userName profilePicture.secure_url",
    //     })
    // }else if(req.user.role == roles.user){
    //     posts = await Post.find({isDeleted: false, user: req.user._id}).populate({
    //         path:"user",
    //         select:"userName profilePicture.secure_url",
    //     })
    // }
    // return res.json({success: true, results:{posts}})

////////////////////////////////////////////////////////////////////////////////



///////// 1 get comments for each




    // const posts = await Post.find({isDeleted:false}).populate({
    //     path:"user",
    //     select: "userName profilePicture.secure_url"
    // })
    // let results = []
    // for(const post of posts){
    //     const comments = await Comment.find({post: post._id, isDeleted:false});
    //     results.push({post, comments});
    // }

////////////////////////////////////////////////////////////////////////////////


// /////// 2 stream

//     const cursor = Post.find({isDeleted:false}).cursor();
//     let results=[];
//     for (
//         let post = await cursor.next(); 
//         post!=null; 
//         post = await cursor.next()
//     ){
//         const comments = await Comment.find({post: post._id, isDeleted:false});
//         results.push({post, comments});
//     }


    // 3 save comments in post 


    // 4 virtual populate
    //////////////////////////////////////


    const {page} =req.query;

    const results = await Post.find({isDeleted:false}).populate({
        path:"user",
        select: "userName profilePicture.secure_url"
    }).paginate(page)



    return res.json({success: true, results})
})




export const allFreezedPosts  = asyncHandler(async(req, res, next)=>{
    let posts;
    if(req.user.role == roles.admin){
        posts = await Post.find({isDeleted:true}).populate({
            path:"user",
            select:"userName profilePicture.secure_url",
        })
    }else if(req.user.role == roles.user){
        posts = await Post.find({isDeleted: true, user: req.user._id}).populate({
            path:"user",
            select:"userName profilePicture.secure_url",
        })
    }
    return res.json({success: true, results:{posts}})
})



export const likeUnLikePost = asyncHandler(async(req, res, next)=>{
    // req.user
    const {id} = req.params;
    const userId = req.user._id;
    const post = await Post.findOne({_id:id, isDeleted:false});
    if(!post) return next(new Error("Post not found", {cause:404}))

    const userExists = post.likes.find((user) => user.toString() == userId.toString())

    if(!userExists){
        post.likes.push(userId);
        await post.save();
    }else{
        post.likes = post.likes.filter((user) => user.toString() != userId.toString())
        await post.save();
    }


    const populatedPost = await Post.findOne({_id: id, isDeleted:false}).populate({path: "likes", select:"userName profilePicture.secure_url" })


    return res.json({success: true, results:{post:populatedPost}});


})