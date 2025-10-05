
const globalErrorHandler = (error,req ,res , next) =>{
    const status = error.cause || 500;
    return res.status(status).json({ 
        success:false, 
        name:error.name, 
        message: error.message, 
        stack:error.stack,
        details: error.details || null,   
        original: error._original || null });
}
export default globalErrorHandler;

