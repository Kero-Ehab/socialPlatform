import { roles } from "../../DB/models/user.model.js";




export const endPoint = {
    createComment: [roles.user],
    deleteComment:[roles.user, roles.admin],
    updateComment: [roles.user],
    getComment:[roles.user, roles.admin],
    likeUnLikeComment:[roles.user],
    addReply:[roles.user],
    hardDeleteComment:[roles.user, roles.admin]

}