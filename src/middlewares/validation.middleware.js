


import joi from 'joi'

export const validation = (schema) =>{
    return (req, res, next) => {
        const data = {...req.params,...req.body,...req.query};
        console.log({dataBeforeFile: data});

        
        if(req.file || req.files?.length){
            //data.file = [req.file] || req.files;
            data.file = req.file || req.files;
        }
        console.log({dataAfterFile: data});
        const result = schema.validate(data , {abortEarly:false});
        if(result.error){
            const messageList = result.error.details.map(err => err.message);
            //return next(new Error(messageList,{cause:400}));
            return res.status(400).json({
                success: false,
                message: messageList.join(", "),
                stack: result.error.stack
            });
        }
        return next();
    }
}


export const generalField = {
    email: joi.string().required(),
    otp: joi.string().length(5),
    password: joi.string(),
    confirmPassword: joi.string().valid(joi.ref("password")).required(),
    userName: joi.string().min(3).max(15),
    phone: joi.string().required(),
    gender: joi.string().valid("male" , "female").required(),
    roles: joi.string().valid("user" , "admin")
}



export const fileObj = {
        fieldname:joi.string().valid("images").required(),
        originalname: joi.string().required(),
        encoding:joi.string().required(),
        mimetype:joi.string().required(),
        size: joi.number().required(),
        destination: joi.string().required(),
        filename: joi.string().required(),
        path:joi.string().required(),

    }