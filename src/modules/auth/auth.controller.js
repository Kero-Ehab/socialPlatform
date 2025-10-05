import { Router } from "express";
import * as authService from '../auth/auth.service.js';
import * as authSchemas from "./auth.validation.js"
import { asyncHandler } from '../../utils/errorHandeling/asyncHandler.js';
import { validation } from "../../middlewares/validation.middleware.js";
import isAuthenticated from "../../middlewares/authentecation.middleware.js"
//import * as authValidation from '../auth/auth.validation.js';
const router = Router();



router.post("/reset_password", validation(authSchemas.resetPassword), asyncHandler(authService.resetPassword))
router.post("/forget_password" , validation(authSchemas.forgetPassword), asyncHandler(authService.forgetPassword))
router.post("/verify", validation(authSchemas.sendOTP), asyncHandler(authService.sendOTP));
router.post("/register", validation(authSchemas.register), asyncHandler(authService.register));
router.post("/login", validation(authSchemas.login), asyncHandler(authService.login));
router.post("/new_access", validation(authSchemas.newAccessToken), asyncHandler(authService.new_access))
router.post("/loginGmail", validation(authSchemas.loginWithGmail),asyncHandler(authService.loginWithGmail))

//router.post("/forgetPassword", validation(authValidation.forgetPassword), asyncHandler(authService.forgetPassword));
//router.post("/resetPassword", validation(authValidation.resetPassword), asyncHandler(authService.resetPassword));
//router.post("/newAccessToken", validation(authValidation.newAccessToken), asyncHandler(authService.newAccessToken));
//router.post("/loginWithGmail", validation(authValidation.loginWithGmail), asyncHandler(authService.loginWithGmail));
//router.post("/verify", validation(authSchemas.verify), asyncHandler(authService.verify));



export default router;

