import {roles} from "../../DB/models/user.model.js"



const endPoints = {
    profile:[roles.admin , roles.user],
    updateProfile: [roles.user],
    updatePassword: [roles.user],
    deactivateAccount: [roles.user],
    updateEmail: [roles.user]
}


export default endPoints