

import joi from "joi";


import { validation } from "../../middlewares/validation.middleware.js";
import { roles } from "../../DB/models/user.model.js";


export const changeRole = joi.object({
    userId: joi.custom(validation).required(),
    role: joi.string().valid(...Object.values(roles))
})

