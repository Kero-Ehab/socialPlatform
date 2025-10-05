




import { roles } from "../../DB/models/user.model.js"



export const endPoint = {
    getAll : [roles.admin, roles.superadmin],
    changeRole: [roles.admin, roles.superadmin]
}


