import DB from "./DB/connection.js"
import authController from './modules/auth/auth.controller.js'
import globalErrorHandler from "./utils/errorHandeling/globalErrorHanddler.js";
import userController from './modules/user/user.controller.js'
import postRouter from "./modules/post/post.controller.js"
import adminRouter from "./modules/admin/admin.controller.js"

import commentRouter from "./modules/comment/comment.controller.js"
import {rateLimit} from "express-rate-limit"
import {createHandler} from "graphql-http/lib/use/express"
import { schema } from "./app.schema.js";



import notFoundHandler from './utils/errorHandeling/notfoundHandler.js'
import cors from 'cors';
import morgan from 'morgan';
import helmet from "helmet";
import Joi from "joi";

const { options } = Joi;



const limiter = rateLimit({
    windowMs: 5*60*1000, // 5 min // default 1 min
    limit:2,
    // limit: async function (req, res){
    //     if (1){}
    // }
    message:"Exceed the limit!",
    statusCode:400,
    handler:(req,res,next,options)=>{
        //console.log(req.rateLimit);
        return next(new Error (options.message, {cause: options.statusCode}))
    },
    legacyHeaders:false,
    // standardHeaders:"draft-7",
    // keyGenerator: (req, res)=>{
    //     return req.ip;
    // },
    //requestPropertyName: "route",//default "reateLimit",
    // skip: (req, res) =>{// make rateLimite off
    //     return !["::1", "192.165.0.52"].includes("::1");
    // },
    //skipSuccessfulRequests:true,//if req true this is not in limits--
    // skipFailedRequests
    // //statusCode > 400 failedRequest
    // requestWasSuccessful:(req, res)=>{
    //     return res.statusCode < 400;
    // }
});

const bootstrap = async (app, express)=>{
    

    await DB();
    app.use("/graphQL" , createHandler({schema}))
    app.use(limiter) //global
    app.use(cors());
    app.use(helmet())
    app.use(morgan("dev"));
    app.use(express.json());
    
    //await DB();
    //app.use('/uploads', express.static("uploads"))
    app.use('/auth', authController);
    app.use('/user', userController);
    app.use("/post", postRouter)
    app.use("/comment", commentRouter)
    app.use("/admin", adminRouter)

    //app.all('*', notFoundHandler)
    app.use(globalErrorHandler);
}

export default bootstrap 