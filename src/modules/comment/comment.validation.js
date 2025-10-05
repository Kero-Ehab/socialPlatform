import joi from "joi"
import { fileObj } from "../../middlewares/validation.middleware.js"
import Post from "../../DB/models/post.model.js";
import { isValidObjectId } from "mongoose";





export const createComment = joi.object({
    postId: joi.custom(isValidObjectId).required(),
    text: joi.string(),
    file: joi.object(fileObj),
}).or("text", "file");




export const updateComment = joi.object({
    id: joi.custom(isValidObjectId).required(),
    text: joi.string(),
    file: joi.object(fileObj),
}).or("text", "file");


export const deleteComment = joi.object({
    id: joi.custom(isValidObjectId).required(),
    
})



export const getComment = joi.object({
    postId: joi.custom(isValidObjectId).required(),
    
})


export const likeUnLikeComment = joi.object({
    id: joi.custom(isValidObjectId).required(),
}).required()

export  const addReply = joi.object({
    id: joi.custom(isValidObjectId).required(),
    postId: joi.custom(isValidObjectId).required(),
    text: joi.string(),
    file: joi.object(fileObj),
}).or("text", "file");


export const hardDeleteComment = joi.object({
    id: joi.custom(isValidObjectId).required(),
})
//افتكر بكرا شوف فايل دا بيعمل ايه 
