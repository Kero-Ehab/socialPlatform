



const isAuthorized = (role) =>{
    return (req ,res , next) =>{
        // !roles.includes(req.user.role)
        // req.user.role !== role
        if(!role.includes(req.user.role)){
            return next(new Error ("Unauthorized" , {cause:403}));
        }
        return next();
    }
}


export default isAuthorized;