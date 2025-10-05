import DB from "./DB/connection.js"
import authController from './modules/auth/auth.controller.js'
import globalErrorHandler from "./utils/errorHandeling/globalErrorHanddler.js";
import userController from './modules/user/user.controller.js'
import postRouter from "./modules/post/post.controller.js"
import adminRouter from "./modules/admin/admin.controller.js"

import commentRouter from "./modules/comment/comment.controller.js"



import notFoundHandler from './utils/errorHandeling/notfoundHandler.js'
import cors from 'cors';
import morgan from 'morgan';


const bootstrap = async (app, express)=>{
    
    app.use(cors());
    app.use(morgan("dev"));
    app.use(express.json());

    await DB();
    //app.use('/uploads', express.static("uploads"))
    app.use('/auth',authController);
    app.use('/user', userController);
    app.use("/post", postRouter)
    app.use("/comment", commentRouter)
    app.use("/admin", adminRouter)

    //app.all('*', notFoundHandler)
    app.use(globalErrorHandler);
}

export default bootstrap 