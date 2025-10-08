import {Router} from "express"
import isAuthenticated from "../../middlewares/authentecation.middleware.js";
import isAuthorized from "../../middlewares/authorization.middleware.js";
import endPoints from "./post.endPoint.js";
import { uploadCloud } from "../../utils/file uploading/multerCloud.js";
import { validation } from "../../middlewares/validation.middleware.js";
import * as postSchemas from "./post.validation.js"
import * as postService from "./post.service.js"
import { roles } from "../../DB/models/user.model.js";
import commentRouter from "../comment/comment.controller.js"


const router = Router();


router.use("/:postId/comment", commentRouter)


router.post(
    "/", 
    isAuthenticated, 
    //isAuthorized(endPoints.createPost),
    isAuthorized(roles.user),
    uploadCloud().array("images"),
    validation(postSchemas.createPost),
    postService.createPost
)





router.patch(
    "/:id", 
    isAuthenticated, 
    //isAuthorized(endPoints.updatePost),
    isAuthorized(roles.user),
    uploadCloud().array("images"),
    validation(postSchemas.updatePost),
    postService.updatePost
)




//soft delete post 

router.patch(
    "/:id/freeze", 
    isAuthenticated, 
    isAuthorized(endPoints.freezePost),
    validation(postSchemas.freezePost),
    postService.freezePost
)


//restore post
router.patch(
    "/:id/unfreeze", 
    isAuthenticated, 
    isAuthorized(endPoints.unfreezePost),
    validation(postSchemas.unfreezePost),
    postService.unfreezePost
)



// get single post
router.get(
    "/:id", 
    isAuthenticated, 
    isAuthorized(endPoints.getPost),
    validation(postSchemas.getPost),
    postService.getPost
)




// get all active posts
router.get(
    "/all/active", 
    isAuthenticated, 
    isAuthorized(endPoints.getPost),
    validation(postSchemas.allActivePosts),
    postService.allActivePosts
)




// get all freezed posts
router.get(
    "/all/freezed", 
    isAuthenticated, 
    isAuthorized(endPoints.getPost),
    postService.allFreezedPosts
)



router.patch("/:id/like-unlike",
isAuthenticated,
isAuthorized(endPoints.likePost),
validation(postSchemas.likePost),
postService.likeUnLikePost

)



export default router;




