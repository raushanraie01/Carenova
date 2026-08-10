import { Router } from "express";
import { authUser } from "../middleware/auth.middleware.js";
import {
  loginController,
  getMeContrller,
  registerController,
  emailVerifyController,
  logoutController,
} from "../controllers/auth.controller.js";
import authValidation from "../validation/auth.validation.js";

const authRouter = Router();

authRouter.post("/register", authValidation, registerController);

authRouter.post("/login", loginController);

authRouter.get("/get-me", authUser, getMeContrller);

authRouter.get("/verify-email", emailVerifyController);

authRouter.post("/logout", authUser, logoutController);

export default authRouter;
