import { Router } from "express";
import isAuthenticated from "../../middlewares/authentecation.middleware.js";
import isAuthorized from "../../middlewares/authorization.middleware.js";
import { uploadCloud } from "../../utils/file uploading/multerCloud.js";
import { validation } from "../../middlewares/validation.middleware.js";
import * as commentService from "../comment/comment.service.js"
import * as commentSchema from "../comment/comment.validation.js"
import { endPoint } from "./comment.endPoint.js";

const router = Router({mergeParams:true});




//   /post/:postId/comment
router.post("/",
    isAuthenticated,
    isAuthorized(endPoint.createComment),
    uploadCloud().single("images"),
    validation(commentSchema.createComment),
    commentService.createComment
);



// update comment
// comment/:id
router.patch("/:id",
    isAuthenticated,
    isAuthorized(endPoint.updateComment),
    uploadCloud().single("images"),
    validation(commentSchema.updateComment),
    commentService.updateComment
);



// delete comment
// comment/:id
router.patch("/:id/delete",
    isAuthenticated,
    isAuthorized(endPoint.deleteComment),
    uploadCloud().single("images"),
    validation(commentSchema.deleteComment),
    commentService.deleteComment
);





// get all comment
// /post/:postId/comment
router.get("/",
    isAuthenticated,
    isAuthorized(endPoint.getComment),
    validation(commentSchema.getComment),
    commentService.getComment
);


// get all comment
// /post/:postId/comment
router.patch("/:id/like-unlike",
    isAuthenticated,
    isAuthorized(endPoint.likeUnLikeComment),
    validation(commentSchema.likeUnLikeComment),
    commentService.likeUnLikeComment
);


// add repley "comment"
// /post/:postId/comment/:id
router.post("/:id",
    isAuthenticated,
    isAuthorized(endPoint.addReply),
    uploadCloud().single("images"),
    validation(commentSchema.addReply),
    commentService.addReply
)




//delete comment
router.delete("/:id",
    isAuthenticated,
    isAuthorized(endPoint.hardDeleteComment),
    validation(commentSchema.hardDeleteComment),
    commentService.hardDeleteComment
)


export default router;

