// valuses of resolve key logics

import Post from "../../../DB/models/post.model.js"



export const allPosts = async (_,args)=>{

    const posts = await Post.find();


    return posts
}