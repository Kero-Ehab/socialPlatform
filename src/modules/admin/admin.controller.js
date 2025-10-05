





import {Router} from "express";
import isAuthenticated from "../../middlewares/authentecation.middleware.js";
import isAuthorized from "../../middlewares/authorization.middleware.js";
import { validation } from "../../middlewares/validation.middleware.js";
import * as adminService from "../admin/admin.service.js"
import * as adminSchema from "../admin/admin.validation.js"
import { endPoint } from "./admin.endPoint.js";
import { canChangeRole } from "./admin.middleware.js";




const router = Router();






// get all users and posts
router.get(
    "/", 
    isAuthenticated,
    isAuthorized(endPoint.getAll),
    adminService.getAll,

)



router.patch(
    "/role", 
    isAuthenticated,
    isAuthorized(endPoint.changeRole),
    validation(adminSchema.changeRole),
    canChangeRole,
    adminService.changeRole,

)











export default router;


