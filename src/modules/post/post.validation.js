import joi from "joi"
import { fileObj } from "../../middlewares/validation.middleware.js"
import { isValidObjectId } from "mongoose";


export const createPost = joi.object({
    text: joi.string().min(2),
    file: joi.array().items(
        joi.object(fileObj)
)
    
}).or("text", "file")







export const updatePost = joi.object({
    id: joi.custom(isValidObjectId).required(),
    text: joi.string().min(2),
    file: joi.array().items(
        joi.object(fileObj)
)
}).or("text", "file");








export const freezePost = joi.object({
    id: joi.custom(isValidObjectId).required(),
}).required();








export const unfreezePost = joi.object({
    id: joi.custom(isValidObjectId).required(),
}).required();



export const getPost = joi.object({
    id: joi.custom(isValidObjectId).required(),
}).required();




export const likePost = joi.object({
    id: joi.custom(isValidObjectId).required(),
}).required();


export const allActivePosts = joi.object({
    page: joi.number().min(1),
}).required()